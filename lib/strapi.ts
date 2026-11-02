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

const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("fr-FR", {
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

// gère les deux formats de rich text Strapi :
// - Markdown : une chaîne de caractères
// - Blocks : un tableau de blocs JSON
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

// transforme un article Strapi en article de l'application
const toArticle = (item: any): Article => ({
    slug: item.slug,
    date: formatDate(item.publishedAt),
    title: item.title,
    image: strapiMedia(item.cover?.url),
    content: toParagraphs(item.content),
})

const POPULATE = "populate[cover]=true"

// tous les articles, du plus récent au plus ancien
export async function getArticles(): Promise<Article[]> {
    const res = await fetch(
        `${STRAPI_URL}/api/articles?${POPULATE}&sort=publishedAt:desc`,
        { next: { revalidate: 60 } }
    )
    if (!res.ok) throw new Error("Impossible de récupérer les articles")
    const json = await res.json()
    return json.data.map(toArticle)
}

// un article par son slug, ou null s'il n'existe pas
export async function getArticleBySlug(slug: string): Promise<Article | null> {
    const res = await fetch(
        `${STRAPI_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&${POPULATE}`,
        { next: { revalidate: 60 } }
    )
    if (!res.ok) return null
    const json = await res.json()
    return json.data?.[0] ? toArticle(json.data[0]) : null
}