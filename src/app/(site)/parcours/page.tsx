import { PageHeader } from "@/components/PageHeader";
import { SectionSidebar } from "@/components/SectionSidebar";
import { SkillGauge } from "@/components/SkillGauge";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { getExperiences, getProfile, getWorkshops } from "@/lib/supabase/queries";

export const metadata = { title: "Parcours — Eric Towanou" };

const DEFAULT_SOFTWARE = [
  { name: "ArchiCAD", level: 85 },
  { name: "SketchUp", level: 80 },
  { name: "InDesign", level: 75 },
  { name: "Photoshop", level: 70 },
];

const DEFAULT_LANGUAGES = [
  { name: "Français", level: 100 },
  { name: "Anglais", level: 75 },
  { name: "Espagnol", level: 75 },
];

export default async function ParcoursPage() {
  const [profile, experiences, workshops] = await Promise.all([
    getProfile(),
    getExperiences(),
    getWorkshops(),
  ]);

  const software = profile?.skills_software?.length ? profile.skills_software : DEFAULT_SOFTWARE;
  const languages = profile?.languages?.length ? profile.languages : DEFAULT_LANGUAGES;

  return (
    <>
      <PageHeader
        eyebrow="Parcours"
        title="Formation, expériences & compétences"
        intro="ENSAPLV — École Nationale Supérieure d'Architecture de Paris-La Villette."
      />

      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10">
        <div className="flex flex-col gap-16 md:flex-row">
          <div className="md:sticky md:top-24 md:h-fit">
            <SectionSidebar
              items={[
                { id: "formation", label: "Formation" },
                { id: "experience", label: "Expérience" },
                { id: "workshops", label: "Workshops" },
                { id: "competences", label: "Compétences" },
              ]}
            />
          </div>

          <div className="flex-1 space-y-20">
            <section id="formation">
              <Reveal>
                <h2 className="mb-4 text-[1.6rem]">Formation</h2>
                <p className="max-w-[640px] text-navy-2">
                  {profile?.education ??
                    "ENSAPLV — École Nationale Supérieure d'Architecture de Paris-La Villette, Paris (75019). Septembre 2020 – 2026."}
                </p>
              </Reveal>
            </section>

            <section id="experience">
              <Reveal>
                <h2 className="mb-6 text-[1.6rem]">Expérience</h2>
              </Reveal>
              <RevealGroup className="space-y-8">
                {experiences.map((exp) => (
                  <RevealItem key={exp.id} className="border-b border-line pb-8">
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
                  </RevealItem>
                ))}
                {experiences.length === 0 && (
                  <p className="text-text-muted">À compléter depuis le dashboard.</p>
                )}
              </RevealGroup>
            </section>

            <section id="workshops">
              <Reveal>
                <h2 className="mb-6 text-[1.6rem]">Workshops internationaux</h2>
              </Reveal>
              <RevealGroup className="space-y-8">
                {workshops.map((w) => (
                  <RevealItem key={w.id} className="border-b border-line pb-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[1.05rem]">
                        {w.title}
                        <span className="text-text-muted"> — {w.location}</span>
                      </h3>
                      <span className="font-mono text-[0.78rem] text-text-muted">
                        {w.start_date} {w.end_date ? `– ${w.end_date}` : ""}
                      </span>
                    </div>
                    <p className="mt-3 max-w-[640px] text-navy-2">{w.description}</p>
                  </RevealItem>
                ))}
                {workshops.length === 0 && (
                  <p className="text-text-muted">À compléter depuis le dashboard.</p>
                )}
              </RevealGroup>
            </section>

            <section id="competences">
              <Reveal>
                <h2 className="mb-2 text-[1.6rem]">Compétences</h2>
                <p className="mb-8 text-[0.9rem] text-text-muted">
                  Niveau de maîtrise estimé, logiciels et langues.
                </p>
              </Reveal>
              <div className="grid gap-12 sm:grid-cols-2">
                <RevealGroup className="space-y-6">
                  <h3 className="text-[0.85rem] uppercase tracking-[0.08em] text-yellow-dark">
                    Logiciels
                  </h3>
                  {software.map((s) => (
                    <RevealItem key={s.name}>
                      <SkillGauge name={s.name} level={s.level} />
                    </RevealItem>
                  ))}
                </RevealGroup>
                <RevealGroup className="space-y-6">
                  <h3 className="text-[0.85rem] uppercase tracking-[0.08em] text-yellow-dark">
                    Langues
                  </h3>
                  {languages.map((l) => (
                    <RevealItem key={l.name}>
                      <SkillGauge name={l.name} level={l.level} />
                    </RevealItem>
                  ))}
                </RevealGroup>
              </div>

              {profile?.skills_soft && profile.skills_soft.length > 0 && (
                <Reveal delay={0.1} className="mt-12">
                  <h3 className="mb-3 text-[0.85rem] uppercase tracking-[0.08em] text-yellow-dark">
                    Compétences professionnelles
                  </h3>
                  <ul className="flex flex-wrap gap-3">
                    {profile.skills_soft.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border-[1.5px] border-navy px-4 py-1.5 text-[0.85rem] text-navy"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
