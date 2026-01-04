import { supabase } from "./supabase.client"
import type { Post } from "../types/post.types"

export async function getPosts(): Promise<Post[]> {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) throw error
  return data
}
