import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { PostForm } from "./PostForm";
import { DeletePostButton } from "./DeleteButton";

export default async function AdminPostsPage() {
  const supabase = await createClient();
  const { data: posts } = await supabase.from("posts").select("*").order("order", { ascending: true });

  return (
    <div>
      <h1 className="mb-8 text-[1.8rem]">Actus</h1>

      <div className="mb-10 space-y-3">
        {(posts ?? []).map((post) => (
          <div key={post.id} className="flex items-center justify-between rounded-[2px] border border-line bg-white px-5 py-4">
            <div>
              <p className="text-navy">
                {post.title}{" "}
                <span className="text-[0.78rem] uppercase tracking-[0.06em] text-text-muted">
                  {post.published ? "· publié" : "· brouillon"}
                </span>
              </p>
              {post.excerpt && <p className="text-[0.8rem] text-text-muted">{post.excerpt}</p>}
            </div>
            <div className="flex items-center gap-4">
              <Link href={`/admin/posts/${post.id}`} className="text-[0.8rem] text-navy hover:underline">
                Modifier
              </Link>
              <DeletePostButton id={post.id} />
            </div>
          </div>
        ))}
        {(!posts || posts.length === 0) && <p className="text-text-muted">Aucune actu pour l&apos;instant.</p>}
      </div>

      <h2 className="mb-4 text-[1.2rem]">Ajouter une actu</h2>
      <PostForm />
    </div>
  );
}
