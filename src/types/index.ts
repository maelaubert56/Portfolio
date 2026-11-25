export interface Project {
  id: string;
  name: string;
  shortDescription?: string;
  longDescription?: string;
  technologies: string[];
  images: string[];
  imageFit?: "contain";
  githubUrl?: string;
  liveUrl?: string;
  appUrl?: string;
  featured?: boolean;
  createdAt?: string;
}

export interface Experience {
  id: string;
  role?: string;
  company?: string;
  category: "pro" | "associative";
  contractType?: string;
  dateStart: string;
  dateEnd?: string;
  description?: string;
  longDescription?: string;
  logo: string;
  logoBackground?: "neutral";
  location?: string;
  technologies?: string[];
  highlights?: string[];
  projects?: { name: string; logo: string; monochrome?: boolean; url?: string }[];
}

export interface Technology {
  name: string;
  category: "frontend" | "backend" | "tools";
  icon?: string;
  level?: "beginner" | "intermediate" | "advanced";
}

export interface Education {
  id: string;
  title?: string;
  school?: string;
  dateStart: string;
  dateEnd?: string;
  description?: string;
  location?: string;
  icon?: string;
}
