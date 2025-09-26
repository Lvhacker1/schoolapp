'use client'
import Link from "next/link";
import { getHomePosts, HomePostType} from "../../../utils/supabase/queries";
import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/utils/supabase/browser-client";


const HomePosts = ({posts}: {posts: HomePostType}) => {
    const {data} = useQuery ({
        queryKey:['home-posts'],
        queryFn: async() => {
            const supabase = createClient();
            const {data, error} = await getHomePosts(supabase)

            if (error) throw error;
            return data
        }, 
        initialData: posts,
        refetchOnMount: false,
        staleTime: 3000
    })

    console.log(data)
    return (
        <div className="w-[80%] m-auto text-white">
            {data && data.map(({id, slug, title, user_id}) => 
                <Link href= {`/${slug}`} className="block border-1 rounded mt-4 p-4 text-amber-50" key={id}>
                    <h2 className="font-bold text-2xl">{title}</h2> 
                    <div className="text-right" >by {user_id?.username}</div>
                </Link>
            )}
        </div>
    )
}

export default HomePosts