import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { getProfile } from "@/lib/supabase/queries";

export const metadata = { title: "Contact — Eric Towanou" };

export default async function ContactPage() {
  const profile = await getProfile();

  const email = profile?.contact_email ?? "ericalfrinkmerveil.towanou@yahoo.fr";
  const phone = profile?.phone;
  const location = profile?.location;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Discutons de votre projet"
        intro="Disponible pour des stages, collaborations et échanges autour de l'architecture."
      />

      <div className="mx-auto max-w-[760px] px-6 py-16 sm:px-10">
        <Reveal>
        <dl className="space-y-8">
          <div>
            <dt className="text-[0.72rem] uppercase tracking-[0.1em] text-text-muted">
              Email
            </dt>
            <dd className="mt-1 text-[1.2rem]">
              <a href={`mailto:${email}`} className="text-navy hover:text-yellow-dark">
                {email}
              </a>
            </dd>
          </div>
          {phone && (
            <div>
              <dt className="text-[0.72rem] uppercase tracking-[0.1em] text-text-muted">
                Téléphone
              </dt>
              <dd className="mt-1 text-[1.2rem] text-navy">{phone}</dd>
            </div>
          )}
          {location && (
            <div>
              <dt className="text-[0.72rem] uppercase tracking-[0.1em] text-text-muted">
                Localisation
              </dt>
              <dd className="mt-1 text-[1.2rem] text-navy">{location}</dd>
            </div>
          )}
        </dl>
        </Reveal>
      </div>
    </>
  );
}
