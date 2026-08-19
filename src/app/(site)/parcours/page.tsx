import { PageHeader } from "@/components/PageHeader";
import { SectionSidebar } from "@/components/SectionSidebar";
import { getExperiences, getProfile, getWorkshops } from "@/lib/supabase/queries";

export const metadata = { title: "Parcours — Eric Towanou" };

export default async function ParcoursPage() {
  const [profile, experiences, workshops] = await Promise.all([
    getProfile(),
    getExperiences(),
    getWorkshops(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Parcours"
        title="Formation, expériences & workshops"
        intro="ENSAPLV — École Nationale Supérieure d'Architecture de Paris-La Villette."
      />

      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10">
        <div className="flex flex-col gap-16 md:flex-row">
          <SectionSidebar
            items={[
              { id: "formation", label: "Formation" },
              { id: "experience", label: "Expérience" },
              { id: "workshops", label: "Workshops" },
              { id: "competences", label: "Compétences" },
            ]}
          />

          <div className="flex-1 space-y-16">
            <section id="formation">
              <h2 className="mb-4 text-[1.6rem]">Formation</h2>
              <p className="text-navy-2">
                {profile?.education ??
                  "ENSAPLV — École Nationale Supérieure d'Architecture de Paris-La Villette, Paris (75019). Septembre 2020 – 2026."}
              </p>
            </section>

            <section id="experience">
              <h2 className="mb-6 text-[1.6rem]">Expérience</h2>
              <div className="space-y-8">
                {experiences.map((exp) => (
                  <div key={exp.id} className="border-b border-line pb-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[1.05rem]">
                        {exp.title}
                        <span className="text-text-muted"> — {exp.organization}</span>
                      </h3>
                      <span className="font-mono text-[0.78rem] text-text-muted">
                        {exp.start_date} {exp.end_date ? `– ${exp.end_date}` : ""}
                      </span>
                    </div>
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-navy-2">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                {experiences.length === 0 && (
                  <p className="text-text-muted">À compléter depuis le dashboard.</p>
                )}
              </div>
            </section>

            <section id="workshops">
              <h2 className="mb-6 text-[1.6rem]">Workshops internationaux</h2>
              <div className="space-y-8">
                {workshops.map((w) => (
                  <div key={w.id} className="border-b border-line pb-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[1.05rem]">
                        {w.title}
                        <span className="text-text-muted"> — {w.location}</span>
                      </h3>
                      <span className="font-mono text-[0.78rem] text-text-muted">
                        {w.start_date} {w.end_date ? `– ${w.end_date}` : ""}
                      </span>
                    </div>
                    <p className="mt-3 text-navy-2">{w.description}</p>
                  </div>
                ))}
                {workshops.length === 0 && (
                  <p className="text-text-muted">À compléter depuis le dashboard.</p>
                )}
              </div>
            </section>

            <section id="competences">
              <h2 className="mb-6 text-[1.6rem]">Compétences</h2>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="mb-3 text-[0.95rem] uppercase tracking-[0.06em] text-text-muted">
                    Logiciels
                  </h3>
                  <ul className="space-y-1 text-navy-2">
                    {(profile?.skills_software ?? [
                      "ArchiCAD",
                      "SketchUp",
                      "InDesign",
                      "Photoshop",
                    ]).map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-3 text-[0.95rem] uppercase tracking-[0.06em] text-text-muted">
                    Langues
                  </h3>
                  <ul className="space-y-1 text-navy-2">
                    {(profile?.languages ?? [
                      { name: "Français", level: 100 },
                      { name: "Anglais", level: 75 },
                      { name: "Espagnol", level: 75 },
                    ]).map((l) => (
                      <li key={l.name}>
                        {l.name} — {l.level}%
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
