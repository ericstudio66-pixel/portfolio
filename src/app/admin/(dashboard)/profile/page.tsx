import { getProfile } from "@/lib/supabase/queries";
import { ProfileForm } from "./ProfileForm";

export default async function AdminProfilePage() {
  const profile = await getProfile();

  return (
    <div>
      <h1 className="mb-8 text-[1.8rem]">Profil</h1>
      <ProfileForm profile={profile} />
    </div>
  );
}
