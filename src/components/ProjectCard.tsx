import Image from "next/image";
import Link from "next/link";
import type { ProjectWithImages } from "@/lib/supabase/queries";

export function ProjectCard({ project }: { project: ProjectWithImages }) {
  const cover = [...project.project_images]
    .filter((img) => img.file_type !== "pdf")
    .sort((a, b) => a.order - b.order)[0];

  return (
    <Link href={`/projets/${project.slug}`} className="group block max-w-[420px]">
      <div className="relative mb-3.5 aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-cream-2">
        {cover ? (
          <Image
            src={cover.url}
            alt={cover.caption ?? project.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-text-muted">
            <span className="font-heading text-[0.72rem] uppercase tracking-[0.1em]">
              Image à venir
            </span>
          </div>
        )}
      </div>
      <p className="mb-1.5 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-yellow-dark">
        {project.category}
      </p>
      <h3 className="text-[1.15rem] group-hover:text-yellow-dark">
        {project.title}
      </h3>
      <p className="mt-0.5 text-[0.85rem] text-text-muted">
        {project.location} — {project.year_label}
      </p>
    </Link>
  );
}
