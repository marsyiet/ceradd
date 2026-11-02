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

// Formate la date selon la locale ('fr' ou 'en')
const formatDate = (iso: string, locale: string = "fr") =>
    new Date(iso).toLocaleDateString(locale === "en" ? "en-US" : "fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
    })

// extrait le texte d'un noeud du rich text "Blocks" (récursif)
const nodeText = (node: any): string => {
    if (!node) return ""
    if (typeof node.text === "string") return node.text
    if (Array.isArray(node.children)) return node.children.map(nodeText).join("")
    return ""
}

// gère les formats de rich text Strapi (Markdown ou Blocks JSON)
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

// transforme un article Strapi en article de l'application avec prise en compte de la locale
const toArticle = (item: any, locale: string = "fr"): Article => ({
    slug: item.slug,
    date: formatDate(item.publishedAt, locale),
    title: item.title,
    image: strapiMedia(item.cover?.url),
    content: toParagraphs(item.content),
})

const POPULATE = "populate[cover]=true"

// Tous les articles, du plus récent au plus ancien, filtrés par locale
export async function getArticles(locale: string = "fr"): Promise<Article[]> {
    const res = await fetch(
        `${STRAPI_URL}/api/articles?${POPULATE}&locale=${locale}&sort=publishedAt:desc`,
        { next: { revalidate: 60 } }
    )
    if (!res.ok) throw new Error("Impossible de récupérer les articles")
    const json = await res.json()
    return json.data.map((item: any) => toArticle(item, locale))
}

// Un article par son slug et sa locale
export async function getArticleBySlug(slug: string, locale: string = "fr"): Promise<Article | null> {
    const res = await fetch(
        `${STRAPI_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&locale=${locale}&${POPULATE}`,
        { next: { revalidate: 60 } }
    )
    if (!res.ok) return null
    const json = await res.json()
    return json.data?.[0] ? toArticle(json.data[0], locale) : null
}