import { useQuery } from "@tanstack/react-query"
import { getPosts } from "../api/posts.api"
import type { Post } from "../types/post.types"

export function PostsPage() {
  const {
    data,
    isLoading,
    error,
  } = useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: getPosts,
    staleTime: 1000 * 60, // 1 minut
    retry: 2,
    refetchOnWindowFocus: false,
  })

  if (isLoading) return <p>Loading...</p>
  if (error) return <p>Error loading posts</p>

  return (
    <>
      <h1>Posts</h1>

      {data?.map((post) => (
        <article key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </article>
      ))}
    </>
  )
}
