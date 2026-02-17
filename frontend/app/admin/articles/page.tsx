"use client"
import { useEffect, useState } from "react";


export interface item {
    _id: string,
    title: string,
    slug: string,
    content: string,
    tags: [],
    isPublished: boolean,
    publishedAt: string,
    views: number,
    createdAt: string,
    updatedAt: string,
}
export interface pagination {
    total: number,
    page: number,
    limit: number,
    pages: number
}
export interface response {
    success: boolean;
    statusCode: number,
    message: string,
    data: {
        items: item[];
        pagination: pagination;
    }
}
export default function ArticlesPage() {
    const [data, setData] = useState<response | null>(null)
    const [load, isLoad] = useState(true)

    useEffect(() => {
        const getArticles = async () => {
            const res = await fetch("http://localhost:5000/api/articles?page=1&limit=5", {
                cache: "no-store",
            });
            const jsonData = await res.json() as response;
            setData(jsonData);
            
            isLoad(false);
        }
        getArticles();
    }, [])
    if (load) {
        return <>
            .............</>
    }
    return (
        <div>
            <h1>Articles</h1>

            {data?.data.items?.map((item: any) => (
                <div
                    key={item._id}
                    style={{
                        padding: 12,
                        border: "1px solid #ddd",
                        marginBottom: 10,
                    }}
                >
                    <h3>{item.title}</h3>
                    <p>{item.isPublished ? "Published" : "Draft"}</p>

                    <a href={`/admin/articles/${item._id}`}>✏️ Edit</a>
                </div>
            ))}
        </div>
    );
}
