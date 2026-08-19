import Image from "next/image";
import { notFound } from "next/navigation";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { getProjectBySlug } from "@/lib/supabase/queries";

export default async function ProjectDetailPage(
  props: PageProps<"/projets/[slug]">,
) {
  const { slug } = await props.params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  const sorted = [...project.project_images].sort((a, b) => a.order - b.order);
  const [cover, ...gallery] = sorted.filter((f) => f.file_type !== "pdf");
  const documents = sorted.filter((f) => f.file_type === "pdf");

  return (
    <>
      <div className="relative h-[320px] w-full bg-cream-2 sm:h-[420px] lg:h-[520px]">
        {cover ? (
          <Image src={cover.url} alt={cover.caption ?? project.title} fill className="object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-text-muted">
            <span className="font-heading text-[0.78rem] uppercase tracking-[0.14em]">
              Image à venir
            </span>
          </div>
        )}
      </div>

      <div className="mx-auto max-w-[760px] px-6 py-16 sm:px-10">
        <Reveal>
        <p className="mb-3 font-heading text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-yellow-dark">
          {project.category}
        </p>
        <h1 className="text-[2.2rem]">{project.title}</h1>
        <p className="mt-2 text-[1.05rem] text-text-muted">
          {project.location} — {project.year_label}
        </p>
        </Reveal>

        <dl className="mt-10 grid grid-cols-2 gap-y-4 border-y border-line py-6 sm:grid-cols-4">
          <div>
            <dt className="text-[0.72rem] uppercase tracking-[0.1em] text-text-muted">
              Lieu
            </dt>
            <dd className="mt-1 text-navy">{project.location}</dd>
          </div>
          <div>
            <dt className="text-[0.72rem] uppercase tracking-[0.1em] text-text-muted">
              Année
            </dt>
            <dd className="mt-1 text-navy">{project.year_label}</dd>
          </div>
          <div>
            <dt className="text-[0.72rem] uppercase tracking-[0.1em] text-text-muted">
              Catégorie
            </dt>
            <dd className="mt-1 text-navy">{project.category}</dd>
          </div>
        </dl>

        <Reveal className="mt-10 space-y-5 text-navy-2">
          {project.body.split("\n\n").map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </Reveal>

        {gallery.length > 0 && (
          <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2">
            {gallery.map((image) => (
              <RevealItem key={image.id} className="relative aspect-[4/3] overflow-hidden rounded-[2px]">
                <Image src={image.url} alt={image.caption ?? ""} fill className="object-cover" />
              </RevealItem>
            ))}
          </RevealGroup>
        )}

        {documents.length > 0 && (
          <Reveal className="mt-14 border-t border-line pt-10">
            <h2 className="mb-4 text-[1.2rem]">Documents</h2>
            <ul className="space-y-2">
              {documents.map((doc) => (
                <li key={doc.id}>
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 text-navy hover:text-yellow-dark"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6" />
                    </svg>
                    {doc.caption || "Voir le PDF"}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </>
  );
}
