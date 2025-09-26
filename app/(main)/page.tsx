import HomePosts from "../../components/Home/HomePosts";
import { createClient } from "../../utils/supabase/browser-client";
import { getHomePosts } from "../../utils/supabase/queries";

// import { createClient } from "../../utils/supabase/browser-client"; ändra tilll server-client

export default async function Home() {
  const supabase = createClient();
  const { data, error } = await getHomePosts(supabase)

  return (
    <div className="w-[80%] m-auto">
      <h1>blabla</h1>
    <HomePosts posts={data!}/>
    </div>
  );
}
