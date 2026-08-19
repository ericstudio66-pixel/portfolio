import { createClient } from "@/lib/supabase/server";
import type {
  Experience,
  Post,
  Profile,
  Project,
  ProjectImage,
  Workshop,
} from "@/lib/supabase/types";

export type ProjectWithImages = Project & { project_images: ProjectImage[] };

export async function getProfile(): Promise<Profile | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("profile").select("*").limit(1).maybeSingle();
  return data;
}

export async function getExperiences(): Promise<Experience[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("experiences")
    .select("*")
    .order("order", { ascending: true });
  return data ?? [];
}

export async function getWorkshops(): Promise<Workshop[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("workshops")
    .select("*")
    .order("order", { ascending: true });
  return data ?? [];
}

export async function getProjects(): Promise<ProjectWithImages[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("projects")
    .select("*, project_images(*)")
    .eq("published", true)
    .order("order", { ascending: true });
  return (data ?? []) as ProjectWithImages[];
}

export async function getPosts(): Promise<Post[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("posts")
    .select("*")
    .eq("published", true)
    .order("order", { ascending: true });
  return data ?? [];
}

export async function getProjectBySlug(
  slug: string,
): Promise<ProjectWithImages | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("projects")
    .select("*, project_images(*)")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  return data as ProjectWithImages | null;
}
