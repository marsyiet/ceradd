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

// Récupère un article par son slug et sa locale, avec gestion robuste du changement de slug i18n
export async function getArticleBySlug(slug: string, locale: string = "fr"): Promise<Article | null> {
    try {
        // 1. On cherche d'abord normalement avec le slug et la locale demandés
        let res = await fetch(
            `${STRAPI_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&locale=${locale}&${POPULATE}`,
            { next: { revalidate: 60 } }
        )
        if (res.ok) {
            const json = await res.json()
            if (json.data?.[0]) {
                return toArticle(json.data[0], locale)
            }
        }

        // 2. Si non trouvé (ex: l'utilisateur a changé de langue mais le slug a changé),
        // on cherche l'article sans filtrer la locale pour récupérer son équivalent i18n (localizations)
        const fallbackRes = await fetch(
            `${STRAPI_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(slug)}&locale=all&populate[cover]=true&populate[localizations]=true`,
            { next: { revalidate: 60 } }
        )
        if (!fallbackRes.ok) return null
        const fallbackJson = await fallbackRes.json()
        const foundItem = fallbackJson.data?.[0]

        if (!foundItem) return null

        // 3. On extrait la version traduite correspondant à la `locale` demandée
        const localizations = foundItem.localizations ?? []
        const translatedItem = localizations.find((loc: any) => loc.locale === locale)

        if (translatedItem) {
            // On refetch l'article traduit complet avec ses images et son contenu
            const finalRes = await fetch(
                `${STRAPI_URL}/api/articles/${translatedItem.documentId ?? translatedItem.id}?${POPULATE}&locale=${locale}`,
                { next: { revalidate: 60 } }
            )
            if (finalRes.ok) {
                const finalJson = await finalRes.json()
                if (finalJson.data) {
                    return toArticle(finalJson.data, locale)
                }
            }
            return toArticle(translatedItem, locale)
        }

        return null
    } catch (e) {
        console.error("Erreur getArticleBySlug:", e)
        return null
    }
}