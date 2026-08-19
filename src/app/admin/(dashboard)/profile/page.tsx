import { getProfile } from "@/lib/supabase/queries";
import { ProfileForm } from "./ProfileForm";
import { LogoUploader } from "./LogoUploader";

export default async function AdminProfilePage() {
  const profile = await getProfile();

  return (
    <div className="space-y-10">
      <h1 className="text-[1.8rem]">Profil</h1>
      <LogoUploader logoUrl={profile?.logo_url ?? null} />
      <ProfileForm profile={profile} />
    </div>
  );
}
