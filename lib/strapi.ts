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

    // Extraction sécurisée des auteurs
    const rawAuthors = data.authors?.data ?? data.authors ?? []
    const authors: Author[] = Array.isArray(rawAuthors)
        ? rawAuthors.map((author: any) => {
              const attr = author.attributes ?? author
              const avatarObj = attr.avatar?.data ?? attr.avatar
              return {
                  name: attr.name ?? "",
                  avatar: strapiMedia(avatarObj?.url),
              }
          })
        : []

    // Extraction sécurisée de l'image de couverture
    const coverObj = data.cover?.data ?? data.cover
    const imageUrl = coverObj?.url ?? ""

    return {
        slug: data.slug ?? "",
        date: formatDate(data.publishedAt, locale),
        title: data.title ?? "",
        image: strapiMedia(imageUrl),
        content: toParagraphs(data.content),
        authors,
    }
}

// On retire temporairement le populate des auteurs pour que les articles s'affichent à nouveau sans erreur 400
const POPULATE = "populate[cover]=true"

// Récupère tous les articles
export async function getArticles(locale: string = "fr"): Promise<Article[]> {
    try {
        const res = await fetch(
            `${STRAPI_URL}/api/articles?${POPULATE}&locale=${locale}&sort=publishedAt:desc`,
            { next: { revalidate: 0 } } // 0 pour forcer le rafraîchissement immédiat pendant les tests
        )
        if (!res.ok) {
            console.error("Erreur HTTP getArticles:", res.status)
            return []
        }
        const json = await res.json()
        const items = json.data ?? []
        return items.map((item: any) => toArticle(item, locale))
    } catch (e) {
        console.error("Erreur getArticles:", e)
        return []
    }
}

// Récupère un article par son slug et sa locale
export async function getArticleBySlug(slug: string, locale: string = "fr"): Promise<Article | null> {
    try {
        // 1. Essai direct
        const res = await fetch(
            `${STRAPI_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&locale=${locale}&${POPULATE}`,
            { next: { revalidate: 0 } }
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

        const targetRes = await fetch(
            `${STRAPI_URL}/api/articles?filters[documentId][$eq]=${documentId}&locale=${locale}&${POPULATE}`,
            { next: { revalidate: 0 } }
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