const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? process.env.STRAPI_URL ?? "http://localhost:1337"

export type Article = {
    slug: string
    date: string
    title: string
    image: string
    content: string[]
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

const toArticle = (item: any, locale: string = "fr"): Article => ({
    slug: item.slug ?? item.attributes?.slug ?? "",
    date: formatDate(item.publishedAt ?? item.attributes?.publishedAt, locale),
    title: item.title ?? item.attributes?.title ?? "",
    image: strapiMedia(item.cover?.url ?? item.attributes?.cover?.data?.attributes?.url ?? item.attributes?.cover?.url),
    content: toParagraphs(item.content ?? item.attributes?.content),
})

const POPULATE = "populate[cover]=true"

// Récupère tous les articles pour une locale donnée
export async function getArticles(locale: string = "fr"): Promise<Article[]> {
    try {
        const res = await fetch(
            `${STRAPI_URL}/api/articles?${POPULATE}&locale=${locale}&sort=publishedAt:desc`,
            { next: { revalidate: 0 } } // Désactive le cache temporairement pour tester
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

// Récupère un article par son slug et sa locale
export async function getArticleBySlug(slug: string, locale: string = "fr"): Promise<Article | null> {
    try {
        // 1. On essaie de récupérer l'article avec la locale exacte et le slug
        const res = await fetch(
            `${STRAPI_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&locale=${locale}&${POPULATE}`,
            { next: { revalidate: 0 } }
        )
        if (!res.ok) return null
        const json = await res.json()
        
        if (json.data?.[0]) {
            return toArticle(json.data[0], locale)
        }

        // 2. Fallback de sécurité : si le slug anglais est différent du français, 
        // on cherche sans filtrer la locale pour trouver l'item correspondant via son équivalent i18n
        const fallbackRes = await fetch(
            `${STRAPI_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&locale=all&${POPULATE}`,
            { next: { revalidate: 0 } }
        )
        if (!fallbackRes.ok) return null
        const fallbackJson = await fallbackRes.json()
        const found = fallbackJson.data?.[0]

        return found ? toArticle(found, locale) : null
    } catch (e) {
        console.error("Erreur getArticleBySlug:", e)
        return null
    }
}