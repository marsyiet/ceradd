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

const formatDate = (iso: string, locale: string = "fr") =>
    new Date(iso).toLocaleDateString(locale === "en" ? "en-US" : "fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
    })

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
    const rawAuthors = item.authors ?? item.attributes?.authors?.data ?? []
    const authors: Author[] = Array.isArray(rawAuthors)
        ? rawAuthors.map((author: any) => {
              const attr = author.attributes ?? author
              return {
                  name: attr.name ?? "",
                  avatar: strapiMedia(attr.avatar?.url ?? attr.avatar?.data?.attributes?.url),
              }
          })
        : []

    return {
        slug: item.slug ?? item.attributes?.slug ?? "",
        date: formatDate(item.publishedAt ?? item.attributes?.publishedAt, locale),
        title: item.title ?? item.attributes?.title ?? "",
        image: strapiMedia(item.cover?.url ?? item.attributes?.cover?.data?.attributes?.url ?? item.attributes?.cover?.url),
        content: toParagraphs(item.content ?? item.attributes?.content),
        authors,
    }
}

// On peuple la couverture ET les auteurs (avec leur avatar)
const POPULATE = "populate[cover]=true&populate[authors][populate][avatar]=true"

// Tous les articles pour une locale
export async function getArticles(locale: string = "fr"): Promise<Article[]> {
    try {
        const res = await fetch(
            `${STRAPI_URL}/api/articles?${POPULATE}&locale=${locale}&sort=publishedAt:desc`,
            { next: { revalidate: 60 } }
        )
        if (!res.ok) return []
        const json = await res.json()
        const items = json.data ?? []
        return items.map((item: any) => toArticle(item, locale))
    } catch (e) {
        console.error("Erreur getArticles:", e)
        return []
    }
}

// Récupère un article par son slug et sa locale (compatible Strapi v5 et changement de slug i18n)
export async function getArticleBySlug(slug: string, locale: string = "fr"): Promise<Article | null> {
    try {
        // 1. Essai direct avec le slug et la locale demandés
        const res = await fetch(
            `${STRAPI_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&locale=${locale}&${POPULATE}`,
            { next: { revalidate: 60 } }
        )
        if (res.ok) {
            const json = await res.json()
            if (json.data?.[0]) {
                return toArticle(json.data[0], locale)
            }
        }

        // 2. Si non trouvé (changement de langue avec slug différent), 
        // on cherche l'article par son slug peu importe la langue pour récupérer son documentId
        const searchRes = await fetch(
            `${STRAPI_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(slug)}`,
            { next: { revalidate: 60 } }
        )
        if (!searchRes.ok) return null
        const searchJson = await searchRes.json()
        const baseItem = searchJson.data?.[0]

        if (!baseItem) return null

        // Récupération du documentId (spécifique à Strapi v5)
        const documentId = baseItem.documentId ?? baseItem.id

        // 3. On interroge Strapi pour obtenir la version de cet article dans la bonne locale avec les auteurs
        const targetRes = await fetch(
            `${STRAPI_URL}/api/articles?filters[documentId][$eq]=${documentId}&locale=${locale}&${POPULATE}`,
            { next: { revalidate: 60 } }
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