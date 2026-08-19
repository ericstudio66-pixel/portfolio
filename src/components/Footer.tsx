import { SocialLinks } from "./SocialLinks";

export function Footer({
  socialLinks = [],
}: {
  socialLinks?: { platform: string; url: string }[];
}) {
  return (
    <footer className="mt-auto border-t border-line bg-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-10 text-[0.85rem] text-text-muted sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <span>Eric Towanou — Architecture, Urbanisme, Design.</span>
        <SocialLinks links={socialLinks} />
        <span>&copy; {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
