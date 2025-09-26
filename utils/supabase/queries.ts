import { createClient } from "./browser-client"
import {type  QueryData } from "@supabase/supabase-js"

export const getHomePosts = async (supabase:ReturnType<typeof createClient>) => {
       return await supabase.from('posts')
          .select('id, slug, title, user_id("username")')
          .order('created_at', {ascending: false})
}

export const getSinglePost = async (slug: string) => {
    const supabase = createClient()
    return await supabase.from('posts')
        .select('*')
        .eq('slug', slug)
        .single()
}

export const getSearchPosts = async (searchTerm: string) => {
    const supabase = createClient()
    return await supabase.from('posts')
        .select('slug, title')
        .textSearch('title', `'${searchTerm}'`,)
}

export type HomePostType = QueryData<ReturnType<typeof getHomePosts>>