'use client'
import { getSearchPosts } from "@/utils/supabase/queries";
import { useQuery } from "@tanstack/react-query";
import { Link, Search } from "lucide-react";
import { SetStateAction, useState } from "react";


const SearchInput = () => {
    const [userInput, setUserInput] = useState<string>('');

    const {data} = useQuery ({
        queryKey:['search-results', userInput],
        queryFn: async() => {
            const {data, error} = await getSearchPosts(userInput)
            if (error) throw error;
            return data
        },
        enabled: userInput && userInput.length > 3 ? true : false,
    })


    const handleChange = (e: {target: {value: SetStateAction<string>}}) => {
        setUserInput(e.target.value)
    }

    return (
        <>
    <div className="flex items-center gap-2 border-2 rounded p-4 w-[300px] m-auto mt-4">
        <Search />
        <input className="border-1" name="search" id="search" placeholder="Search by post title" value={userInput} onChange={handleChange} />
    </div>
    {data && 
        <div onClick={() => setUserInput('')} className="w-[300px] m-auto mt-2 p-4 border-2 rounded text-white">
            {data?.map(({ slug, title }) => (
            <Link href={`/${slug}`} key={slug}>{title}</Link>
            ))}
        </div>
    }
    </>
)}

export default SearchInput;