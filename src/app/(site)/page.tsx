import { ButtonLink } from "@/components/Button";
import { DiscoverList } from "@/components/DiscoverList";
import { getProfile } from "@/lib/supabase/queries";

export default async function HomePage() {
  const profile = await getProfile();

  const name = profile?.name ?? "Eric Towanou";
  const tagline = profile?.tagline ?? "Architecture, Urbanisme, Design.";
  const bio =
    profile?.bio ??
    "Étudiant en architecture en 5e année à l'ENSAPLV, je développe une pratique à la croisée de l'analyse urbaine, du logement collectif et des workshops internationaux.";

  return (
    <>
      <section className="px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-4 font-heading text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-yellow-dark">
            {tagline}
          </p>
          <h1 className="max-w-[760px] text-[2.6rem] sm:text-[3.4rem]">
            {name}
          </h1>
          <p className="mt-6 max-w-[640px] text-[1.05rem] text-navy-2">{bio}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/projets">Voir les projets</ButtonLink>
            {profile?.cv_url ? (
              <ButtonLink href={profile.cv_url} variant="solid">
                Télécharger le CV
              </ButtonLink>
            ) : (
              <ButtonLink href="/parcours" variant="solid">
                Voir le parcours
              </ButtonLink>
            )}
          </div>
        </div>
      </section>

      <section className="bg-cream-2 px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="mb-8 text-[1.9rem]">Découvrir aussi</h2>
          <DiscoverList
            items={[
              { href: "/parcours", label: "Parcours" },
              { href: "/projets", label: "Projets" },
              { href: "/contact", label: "Contact" },
            ]}
          />
        </div>
      </section>
    </>
  );
}
