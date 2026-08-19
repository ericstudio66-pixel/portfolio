export type Profile = {
  id: string;
  name: string;
  tagline: string;
  bio: string;
  contact_email: string;
  phone: string | null;
  location: string | null;
  education: string | null;
  skills_software: { name: string; level: number }[];
  skills_soft: string[];
  languages: { name: string; level: number }[];
  cv_url: string | null;
  logo_url: string | null;
  social_links: { platform: string; url: string }[];
};

export type Post = {
  id: string;
  title: string;
  excerpt: string | null;
  cover_url: string | null;
  link_url: string | null;
  order: number;
  published: boolean;
};

export type Experience = {
  id: string;
  title: string;
  organization: string;
  kind: "stage" | "professionnelle";
  start_date: string | null;
  end_date: string | null;
  bullets: string[];
  order: number;
};

export type Workshop = {
  id: string;
  title: string;
  location: string;
  start_date: string | null;
  end_date: string | null;
  description: string;
  order: number;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  location: string;
  year_label: string;
  category: string;
  summary: string;
  body: string;
  order: number;
  published: boolean;
};

export type ProjectImage = {
  id: string;
  project_id: string;
  url: string;
  caption: string | null;
  order: number;
  file_type: "image" | "pdf";
};
