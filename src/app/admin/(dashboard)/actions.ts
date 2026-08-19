"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  return supabase;
}

function parseList(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseLanguages(value: FormDataEntryValue | null) {
  return parseList(value).map((line) => {
    const [name, level] = line.split(",").map((v) => v.trim());
    return { name, level: Number(level ?? 0) };
  });
}

function parseSocialLinks(value: FormDataEntryValue | null) {
  return parseList(value).map((line) => {
    const [platform, ...rest] = line.split(",").map((v) => v.trim());
    return { platform, url: rest.join(",").trim() };
  });
}

function sanitizedExtension(filename: string, fallback = "jpg") {
  return filename.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || fallback;
}

// --- Profile ---

export async function updateProfile(_prevState: unknown, formData: FormData) {
  const supabase = await requireUser();

  const payload = {
    name: String(formData.get("name") ?? ""),
    tagline: String(formData.get("tagline") ?? ""),
    bio: String(formData.get("bio") ?? ""),
    contact_email: String(formData.get("contact_email") ?? ""),
    phone: String(formData.get("phone") ?? "") || null,
    location: String(formData.get("location") ?? "") || null,
    education: String(formData.get("education") ?? "") || null,
    skills_software: parseLanguages(formData.get("skills_software")),
    skills_soft: parseList(formData.get("skills_soft")),
    languages: parseLanguages(formData.get("languages")),
    cv_url: String(formData.get("cv_url") ?? "") || null,
    social_links: parseSocialLinks(formData.get("social_links")),
  };

  const { data: existing } = await supabase.from("profile").select("id").limit(1).maybeSingle();

  const { error } = existing
    ? await supabase.from("profile").update(payload).eq("id", existing.id)
    : await supabase.from("profile").insert(payload);

  if (error) return { error: error.message };

  revalidatePath("/", "layout");
  revalidatePath("/admin/profile");
  return { error: null, success: true };
}

export async function uploadLogo(_prevState: unknown, formData: FormData) {
  const supabase = await requireUser();

  const file = formData.get("file") as File | null;
  if (!file || file.size === 0) return { error: "Choisis une image." };
  if (file.size > 4 * 1024 * 1024) return { error: "Le logo doit faire moins de 4 Mo." };

  const path = `site/logo-${crypto.randomUUID()}.${sanitizedExtension(file.name, "png")}`;
  const { error: uploadError } = await supabase.storage.from("project-images").upload(path, file);
  if (uploadError) return { error: uploadError.message };

  const {
    data: { publicUrl },
  } = supabase.storage.from("project-images").getPublicUrl(path);

  const { data: existing } = await supabase.from("profile").select("id").limit(1).maybeSingle();
  const { error } = existing
    ? await supabase.from("profile").update({ logo_url: publicUrl }).eq("id", existing.id)
    : await supabase.from("profile").insert({ name: "Eric Towanou", contact_email: "", logo_url: publicUrl });

  if (error) return { error: error.message };

  revalidatePath("/", "layout");
  revalidatePath("/admin/profile");
  return { error: null, success: true };
}

// --- Experiences ---

export async function upsertExperience(_prevState: unknown, formData: FormData) {
  const supabase = await requireUser();

  const id = String(formData.get("id") ?? "");
  const payload = {
    title: String(formData.get("title") ?? ""),
    organization: String(formData.get("organization") ?? ""),
    kind: String(formData.get("kind") ?? "stage") as "stage" | "professionnelle",
    start_date: String(formData.get("start_date") ?? "") || null,
    end_date: String(formData.get("end_date") ?? "") || null,
    bullets: parseList(formData.get("bullets")),
    order: Number(formData.get("order") ?? 0),
  };

  const { error } = id
    ? await supabase.from("experiences").update(payload).eq("id", id)
    : await supabase.from("experiences").insert(payload);

  if (error) return { error: error.message };

  revalidatePath("/parcours");
  revalidatePath("/admin/experiences");
  redirect("/admin/experiences");
}

export async function deleteExperience(id: string) {
  const supabase = await requireUser();
  await supabase.from("experiences").delete().eq("id", id);
  revalidatePath("/parcours");
  revalidatePath("/admin/experiences");
}

// --- Workshops ---

export async function upsertWorkshop(_prevState: unknown, formData: FormData) {
  const supabase = await requireUser();

  const id = String(formData.get("id") ?? "");
  const payload = {
    title: String(formData.get("title") ?? ""),
    location: String(formData.get("location") ?? ""),
    start_date: String(formData.get("start_date") ?? "") || null,
    end_date: String(formData.get("end_date") ?? "") || null,
    description: String(formData.get("description") ?? ""),
    order: Number(formData.get("order") ?? 0),
  };

  const { error } = id
    ? await supabase.from("workshops").update(payload).eq("id", id)
    : await supabase.from("workshops").insert(payload);

  if (error) return { error: error.message };

  revalidatePath("/parcours");
  revalidatePath("/admin/workshops");
  redirect("/admin/workshops");
}

export async function deleteWorkshop(id: string) {
  const supabase = await requireUser();
  await supabase.from("workshops").delete().eq("id", id);
  revalidatePath("/parcours");
  revalidatePath("/admin/workshops");
}

// --- Projects ---

export async function upsertProject(_prevState: unknown, formData: FormData) {
  const supabase = await requireUser();

  const id = String(formData.get("id") ?? "");
  const payload = {
    slug: String(formData.get("slug") ?? ""),
    title: String(formData.get("title") ?? ""),
    location: String(formData.get("location") ?? ""),
    year_label: String(formData.get("year_label") ?? ""),
    category: String(formData.get("category") ?? ""),
    summary: String(formData.get("summary") ?? ""),
    body: String(formData.get("body") ?? ""),
    order: Number(formData.get("order") ?? 0),
    published: formData.get("published") === "on",
  };

  const { error, data } = id
    ? await supabase.from("projects").update(payload).eq("id", id).select("id").single()
    : await supabase.from("projects").insert(payload).select("id").single();

  if (error) return { error: error.message };

  revalidatePath("/projets");
  revalidatePath("/admin/projects");
  redirect(`/admin/projects/${data.id}`);
}

export async function deleteProject(id: string) {
  const supabase = await requireUser();
  await supabase.from("projects").delete().eq("id", id);
  revalidatePath("/projets");
  revalidatePath("/admin/projects");
}

// --- Project images ---

export async function addProjectImage(_prevState: unknown, formData: FormData) {
  const supabase = await requireUser();

  const projectId = String(formData.get("project_id") ?? "");
  const file = formData.get("file") as File | null;

  if (!file || file.size === 0) return { error: "Choisis un fichier." };

  const isPdf = file.type === "application/pdf";
  const extension = sanitizedExtension(file.name, isPdf ? "pdf" : "jpg");
  const path = `${projectId}/${crypto.randomUUID()}.${extension}`;
  const { error: uploadError } = await supabase.storage
    .from("project-images")
    .upload(path, file);

  if (uploadError) return { error: uploadError.message };

  const {
    data: { publicUrl },
  } = supabase.storage.from("project-images").getPublicUrl(path);

  const { error } = await supabase.from("project_images").insert({
    project_id: projectId,
    url: publicUrl,
    caption: String(formData.get("caption") ?? "") || null,
    order: Number(formData.get("order") ?? 0),
    file_type: isPdf ? "pdf" : "image",
  });

  if (error) return { error: error.message };

  revalidatePath(`/admin/projects/${projectId}`);
  revalidatePath("/projets");
  return { error: null, success: true };
}

export async function deleteProjectImage(id: string, projectId: string) {
  const supabase = await requireUser();
  await supabase.from("project_images").delete().eq("id", id);
  revalidatePath(`/admin/projects/${projectId}`);
  revalidatePath("/projets");
}

// --- Posts ---

export async function upsertPost(_prevState: unknown, formData: FormData) {
  const supabase = await requireUser();

  const id = String(formData.get("id") ?? "");
  let coverUrl = String(formData.get("existing_cover_url") ?? "") || null;

  const file = formData.get("file") as File | null;
  if (file && file.size > 0) {
    if (file.size > 4 * 1024 * 1024) return { error: "L'image doit faire moins de 4 Mo." };
    const path = `posts/${crypto.randomUUID()}.${sanitizedExtension(file.name)}`;
    const { error: uploadError } = await supabase.storage.from("project-images").upload(path, file);
    if (uploadError) return { error: uploadError.message };
    const {
      data: { publicUrl },
    } = supabase.storage.from("project-images").getPublicUrl(path);
    coverUrl = publicUrl;
  }

  const payload = {
    title: String(formData.get("title") ?? ""),
    excerpt: String(formData.get("excerpt") ?? "") || null,
    link_url: String(formData.get("link_url") ?? "") || null,
    order: Number(formData.get("order") ?? 0),
    published: formData.get("published") === "on",
    cover_url: coverUrl,
  };

  const { error } = id
    ? await supabase.from("posts").update(payload).eq("id", id)
    : await supabase.from("posts").insert(payload);

  if (error) return { error: error.message };

  revalidatePath("/", "layout");
  revalidatePath("/admin/posts");
  redirect("/admin/posts");
}

export async function deletePost(id: string) {
  const supabase = await requireUser();
  await supabase.from("posts").delete().eq("id", id);
  revalidatePath("/", "layout");
  revalidatePath("/admin/posts");
}
