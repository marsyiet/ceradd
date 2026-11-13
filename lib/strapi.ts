const STRAPI_URL =
    process.env.NEXT_PUBLIC_STRAPI_URL ??
    process.env.STRAPI_URL ??
    "http://localhost:1337"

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

export type TimelineItem = {
    event: string
    date: string
}

export type Project = {
    slug: string
    date: string
    title: string
    image: string
    images: string[]
    description: string
    context: string
    objectives: string
    approach: string
    timeline: TimelineItem[]
    results: string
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

export type ProjectsPage = {
    projects: Project[]
    pagination: Pagination
}

export function strapiMedia(url?: string) {
    if (!url) return ""
    return url.startsWith("http") ? url : `${STRAPI_URL}${url}`
}

const formatDate = (iso: string, locale: string = "fr") => {
    if (!iso) return ""

    return new Date(iso).toLocaleDateString(
        locale === "en" ? "en-US" : "fr-FR",
        {
            day: "numeric",
            month: "long",
            year: "numeric",
        }
    )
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

const imageUrls = (media: any): string[] => {
    const raw = media?.data ?? media
    const list = Array.isArray(raw) ? raw : raw ? [raw] : []

    return list
        .map((m: any) => m.attributes ?? m)
        .filter((m: any) => m?.url && (!m.mime || m.mime.startsWith("image/")))
        .map((m: any) => strapiMedia(m.url))
}

const toAuthor = (author: any): Author => {
    const attr = author.attributes ?? author
    const avatarObj = attr.avatar?.data ?? attr.avatar
    const avatarAttr = avatarObj?.attributes ?? avatarObj

    return {
        name: attr.name ?? "",
        avatar: strapiMedia(avatarAttr?.url),
    }
}

const toArticle = (item: any, locale: string = "fr"): Article => {
    const data = item.attributes ?? item

    const rawAuthor = data.author?.data ?? data.author
    const authorList = Array.isArray(rawAuthor)
        ? rawAuthor
        : rawAuthor
          ? [rawAuthor]
          : []

    const authors: Author[] = authorList
        .map(toAuthor)
        .filter((a: Author) => a.name)

    const coverObj = data.cover?.data ?? data.cover
    const coverAttr = coverObj?.attributes ?? coverObj
    const imageUrl = coverAttr?.url ?? ""

    return {
        slug: data.slug ?? "",
        date: formatDate(data.publishedAt, locale),
        title: data.title ?? "",
        image: strapiMedia(imageUrl),
        content: toParagraphs(data.content),
        authors,
    }
}

const toProject = (item: any, locale: string = "fr"): Project => {
    const data = item.attributes ?? item

    const images = imageUrls(data.cover)
    const rawTimeline = data.timeline?.data ?? data.timeline ?? []

    return {
        slug: data.slug ?? "",
        date: formatDate(data.publishedAt, locale),
        title: data.title ?? "",
        image: images[0] ?? "",
        images,
        description: data.description ?? "",
        context: data.context ?? "",
        objectives: data.objectives ?? "",
        approach: data.approach ?? "",
        timeline: rawTimeline.map((entry: any) => {
            const item = entry.attributes ?? entry

            return {
                event: item.event ?? "",
                date: item.date
                    ? new Date(`${item.date}T00:00:00`).toLocaleDateString(
                          locale === "en" ? "en-US" : "fr-FR",
                          {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                          }
                      )
                    : "",
            }
        }),
        results: data.results ?? "",
    }
}

// Articles

const ARTICLE_POPULATES = [
    "populate[cover]=true&populate[author][populate][avatar]=true",
    "populate[cover]=true&populate[author]=true",
    "populate[cover]=true",
]

async function fetchArticles(query: string): Promise<Response> {
    let last: Response | null = null

    for (const populate of ARTICLE_POPULATES) {
        const res = await fetch(
            `${STRAPI_URL}/api/articles?${query}&${populate}`,
            {
                next: { revalidate: 0 },
            }
        )

        if (res.ok) return res

        console.error(
            "Populate refusé par Strapi:",
            populate,
            res.status,
            await res.text()
        )

        last = res
    }

    return last as Response
}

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

export async function getRecentArticles(
    locale: string = "fr",
    limit: number = 4
): Promise<Article[]> {
    const { articles } = await getArticlesPage(locale, 1, limit)
    return articles
}

export async function getArticleBySlug(
    slug: string,
    locale: string = "fr"
): Promise<Article | null> {
    try {
        const res = await fetchArticles(
            `filters[slug][$eq]=${encodeURIComponent(slug)}&locale=${locale}`
        )

        if (res.ok) {
            const json = await res.json()

            if (json.data?.[0]) {
                return toArticle(json.data[0], locale)
            }
        }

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

        return targetItem ? toArticle(targetItem, locale) : null
    } catch (e) {
        console.error("Erreur getArticleBySlug:", e)
        return null
    }
}

// Projects

export async function getProjectsPage(
    locale: string = "fr",
    page: number = 1,
    pageSize: number = 9
): Promise<ProjectsPage> {
    const empty: ProjectsPage = {
        projects: [],
        pagination: { page, pageSize, pageCount: 0, total: 0 },
    }

    try {
        const query = new URLSearchParams({
            locale,
            sort: "publishedAt:desc",
            "pagination[page]": String(page),
            "pagination[pageSize]": String(pageSize),
            "populate[cover]": "true",
            "populate[timeline]": "*",
        })

        const res = await fetch(
            `${STRAPI_URL}/api/projects?${query.toString()}`,
            {
                next: { revalidate: 0 },
            }
        )

        if (!res.ok) {
            console.error(
                "Erreur HTTP getProjectsPage:",
                res.status,
                await res.text()
            )
            return empty
        }

        const json = await res.json()
        const items = json.data ?? []
        const meta = json.meta?.pagination

        return {
            projects: items.map((item: any) => toProject(item, locale)),
            pagination: {
                page: meta?.page ?? page,
                pageSize: meta?.pageSize ?? pageSize,
                pageCount: meta?.pageCount ?? 1,
                total: meta?.total ?? items.length,
            },
        }
    } catch (e) {
        console.error("Erreur getProjectsPage:", e)
        return empty
    }
}

export async function getProjectBySlug(
    slug: string,
    locale: string = "fr"
): Promise<Project | null> {
    try {
        const query = new URLSearchParams({
            "filters[slug][$eq]": slug,
            locale,
            "populate[cover]": "true",
            "populate[timeline]": "*",
        })

        const res = await fetch(
            `${STRAPI_URL}/api/projects?${query.toString()}`,
            { next: { revalidate: 0 } }
        )

        if (!res.ok) {
            console.error("Erreur HTTP getProjectBySlug:", res.status)
            return null
        }

        const json = await res.json()
        const item = json.data?.[0]

        return item ? toProject(item, locale) : null
    } catch (e) {
        console.error("Erreur getProjectBySlug:", e)
        return null
    }
}