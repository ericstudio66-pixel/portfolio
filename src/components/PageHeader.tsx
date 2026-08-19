export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="border-b border-line bg-navy px-6 py-16 text-white sm:px-10 sm:py-20">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-4 font-heading text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-yellow">
          {eyebrow}
        </p>
        <h1 className="max-w-[760px] text-[2.2rem] text-white sm:text-[2.6rem]">
          {title}
        </h1>
        {intro && (
          <p className="mt-4 max-w-[640px] text-[1.05rem] text-[#cfd9e4]">
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}
