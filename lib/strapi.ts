const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? process.env.STRAPI_URL ?? "http://localhost:1337"

export type Author = {
    name: string
    avatar: string
}

export type Article = {
    slug: string
    date: string
    title: string
    image: string
    content: string[]
    authors: Author[]
}

export type Pagination = {
    page: number
    pageSize: number
    pageCount: number
    total: number
}

export type ArticlesPage = {
    articles: Article[]
    pagination: Pagination
}

export function strapiMedia(url?: string) {
    if (!url) return ""
    return url.startsWith("http") ? url : `${STRAPI_URL}${url}`
}

const formatDate = (iso: string, locale: string = "fr") => {
    if (!iso) return ""
    return new Date(iso).toLocaleDateString(locale === "en" ? "en-US" : "fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
    })
}

const nodeText = (node: any): string => {
    if (!node) return ""
    if (typeof node.text === "string") return node.text
    if (Array.isArray(node.children)) return node.children.map(nodeText).join("")
    return ""
}

const toParagraphs = (content: any): string[] => {
    if (!content) return []

    if (typeof content === "string") {
        return content
            .split(/\n{2,}/)
            .map((p) => p.trim())
            .filter(Boolean)
    }

    if (Array.isArray(content)) {
        return content
            .map(nodeText)
            .map((p) => p.trim())
            .filter(Boolean)
    }

    return []
}

const toArticle = (item: any, locale: string = "fr"): Article => {
    // Support universel Strapi v4 / v5 (avec ou sans .attributes)
    const data = item.attributes ?? item

    const rawAuthors = data.authors?.data ?? data.authors ?? []
    const authors: Author[] = Array.isArray(rawAuthors)
        ? rawAuthors.map((author: any) => {
              const attr = author.attributes ?? author
              const avatarObj = attr.avatar?.data ?? attr.avatar
              const avatarAttr = avatarObj?.attributes ?? avatarObj
              return {
                  name: attr.name ?? "",
                  avatar: strapiMedia(avatarAttr?.url),
              }
          })
        : []

    const coverObj = data.cover?.data ?? data.cover
    const imageUrl = coverObj?.attributes?.url ?? coverObj?.url ?? ""

    return {
        slug: data.slug ?? "",
        date: formatDate(data.publishedAt, locale),
        title: data.title ?? "",
        image: strapiMedia(imageUrl),
        content: toParagraphs(data.content),
        authors,
    }
}

const POPULATE_FULL = "populate[cover]=true&populate[authors][populate][avatar]=true"
const POPULATE_BASE = "populate[cover]=true"

// Essaie avec les auteurs, retombe sur la version simple si Strapi refuse
async function fetchArticles(query: string): Promise<Response> {
    const full = await fetch(`${STRAPI_URL}/api/articles?${query}&${POPULATE_FULL}`, {
        next: { revalidate: 0 },
    })
    if (full.ok) return full

    console.error("Populate auteurs refusé par Strapi:", full.status, await full.text())

    return fetch(`${STRAPI_URL}/api/articles?${query}&${POPULATE_BASE}`, {
        next: { revalidate: 0 },
    })
}

// Récupère une page d'articles
export async function getArticlesPage(
    locale: string = "fr",
    page: number = 1,
    pageSize: number = 9
): Promise<ArticlesPage> {
    const empty: ArticlesPage = {
        articles: [],
        pagination: { page, pageSize, pageCount: 0, total: 0 },
    }

    try {
        const res = await fetchArticles(
            `locale=${locale}&sort=publishedAt:desc&pagination[page]=${page}&pagination[pageSize]=${pageSize}`
        )
        if (!res.ok) {
            console.error("Erreur HTTP getArticlesPage:", res.status)
            return empty
        }
        const json = await res.json()
        const items = json.data ?? []
        const meta = json.meta?.pagination

        return {
            articles: items.map((item: any) => toArticle(item, locale)),
            pagination: {
                page: meta?.page ?? page,
                pageSize: meta?.pageSize ?? pageSize,
                pageCount: meta?.pageCount ?? 1,
                total: meta?.total ?? items.length,
            },
        }
    } catch (e) {
        console.error("Erreur getArticlesPage:", e)
        return empty
    }
}

// Récupère les derniers articles
export async function getRecentArticles(locale: string = "fr", limit: number = 4): Promise<Article[]> {
    const { articles } = await getArticlesPage(locale, 1, limit)
    return articles
}

// Récupère un article par son slug et sa locale
export async function getArticleBySlug(slug: string, locale: string = "fr"): Promise<Article | null> {
    try {
        // 1. Essai direct
        const res = await fetchArticles(
            `filters[slug][$eq]=${encodeURIComponent(slug)}&locale=${locale}`
        )
        if (res.ok) {
            const json = await res.json()
            if (json.data?.[0]) {
                return toArticle(json.data[0], locale)
            }
        }

        // 2. Fallback documentId
        const searchRes = await fetch(
            `${STRAPI_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(slug)}`,
            { next: { revalidate: 0 } }
        )
        if (!searchRes.ok) return null
        const searchJson = await searchRes.json()
        const baseItem = searchJson.data?.[0]

        if (!baseItem) return null

        const documentId = baseItem.documentId ?? baseItem.id

        const targetRes = await fetchArticles(
            `filters[documentId][$eq]=${documentId}&locale=${locale}`
        )
        if (!targetRes.ok) return null
        const targetJson = await targetRes.json()
        const targetItem = targetJson.data?.[0]

        if (targetItem) {
            return toArticle(targetItem, locale)
        }

        return null
    } catch (e) {
        console.error("Erreur getArticleBySlug:", e)
        return null
    }
}