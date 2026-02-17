import { apiFetch, handleApiError } from "../client"

const Base_URL = {
    articles: "/api/articles"
}
export interface article {
    title: string,
    slug: string,
    content: string,
    excerpt: string,
    category: string,
    tags: [String],
    coverImage: String,
    isPublished: boolean,
    publishedAt: Date,
    views: number,
    seo: string,
    tenant: string,
}
export const get_articles = async () => {
    try{

        const response = await apiFetch(Base_URL.articles)
        if(!response.success)
            handleApiError
        return response.data.items
    }
    catch(err){
        handleApiError(err)
    }
}