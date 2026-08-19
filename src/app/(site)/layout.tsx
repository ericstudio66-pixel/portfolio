import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getProfile } from "@/lib/supabase/queries";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await getProfile();

  return (
    <>
      <Header logoUrl={profile?.logo_url} />
      {children}
      <Footer socialLinks={profile?.social_links} />
    </>
  );
}
