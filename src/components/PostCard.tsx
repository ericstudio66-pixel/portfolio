import Image from "next/image";
import type { Post } from "@/lib/supabase/types";

export function PostCard({ post }: { post: Post }) {
  const content = (
    <>
      <div className="relative mb-3.5 aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-cream-2">
        {post.cover_url ? (
          <Image src={post.cover_url} alt={post.title} fill className="object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-text-muted">
            <span className="font-heading text-[0.72rem] uppercase tracking-[0.1em]">Actu</span>
          </div>
        )}
      </div>
      <h3 className="text-[1.1rem] group-hover:text-yellow-dark">{post.title}</h3>
      {post.excerpt && <p className="mt-1 text-[0.85rem] text-text-muted">{post.excerpt}</p>}
    </>
  );

  if (post.link_url) {
    return (
      <a href={post.link_url} target="_blank" rel="noreferrer noopener" className="group block">
        {content}
      </a>
    );
  }

  return <div className="block">{content}</div>;
}
