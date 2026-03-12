import { get } from "http"
import { apiFetch, handleApiError } from "../client"

const Base_URL = {
    EditArticle: "/articles/",
    getArticleById: "/articles/byId/",
    newArticle: "/articles",
}
export const edit_article = async (id: string,
    title: string,
    slug: string,
    content: string,
    category: string,
    tags: string[],
    coverImage: string,
) => {
    try {

        const response = await apiFetch(Base_URL.EditArticle + id, {
            method: "PUT",
            body: JSON.stringify({
                title: title,
                slug: slug,
                content: content,
                category: category,
                tags: tags,
                coverImage: coverImage,
            })
        })
        if (!response.success)
            handleApiError
        return response.data.items
    }
    catch (err) {
        handleApiError(err)
    }
}
export const new_article = async (
    title: string,
    content: string,
    isPublished: boolean,
) => {
    try {

        const response = await apiFetch(Base_URL.newArticle, {
            method: "POST",
            body: JSON.stringify({
                title: title,
                content: content,
                isPublished: isPublished,
            })
        })
        console.log(response);
        
        if (!response.success)
            handleApiError(response.message)
        return response.data
    }
    catch (err) {
        handleApiError(err)
    }
}
export const get_article = async (id: string) => {
    try {
        const response = await apiFetch(Base_URL.getArticleById + id, { method: "GET" })
        if (!response.success)
            handleApiError
        return response.data.items
    }
    catch (err) {
        handleApiError(err)
    }
}