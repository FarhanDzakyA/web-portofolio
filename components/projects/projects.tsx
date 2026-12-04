import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Cake,
  Lock,
  Package,
  Server,
  Wallet,
  Warehouse,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";

/**
 * Project imagery below is mockup-only. All visuals are sourced from
 * Dribbble and credit belongs to the original creators on dribbble.com.
 * Replace these with your own work before shipping.
 */

type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  techStack: string;
  imageRatio: number;
  image: string;
  imageAlt: string;
  githubUrl?: string;
  repositoryVisibility: "public" | "private";
};

const PROJECTS: Project[] = [
  {
    id: "sikebas",
    icon: Server,
    iconLabel: "SIKEBAS RESTful API Prototype",
    title:
      "A RESTful API prototype for tuition fee relief and exemption application.",
    description:
      "Developed as an undergraduate thesis project, this RESTful API provides 11 endpoints to support student-side tuition fee relief and exemption application workflows, with JWT-based authentication and OpenAPI documentation.",
    techStack:
      "Laravel · JWT · PostgreSQL · OpenAPI · Swagger UI",
    imageRatio: 16 / 9,
    image: "/projects/SIKEBAS_RESTfulAPI.webp",
    imageAlt: "SIKEBAS RESTful API documentation and showcase.",
    githubUrl: "",
    repositoryVisibility: "private",
  },
  {
    id: "sparcom",
    icon: Package,
    iconLabel: "SPARCOM",
    title:
      "A web-based inventory management system for operational needs.",
    description:
      "Developed during an internship at PGNCOM's Lampung Regional Office, Labuhan Maringgai Site. SPARCOM is designed to simplify inventory management and support day-to-day operational activities, through a centralized web application.",
    techStack:
      "Laravel · HTML · CSS · JavaScript · Bootstrap · MySQL",
    imageRatio: 16 / 9,
    image: "/projects/SPARCOM.webp",
    imageAlt: "SPARCOM inventory management system interface.",
    githubUrl: "",
    repositoryVisibility: "private",
  },
  {
    id: "skintology",
    icon: BrainCircuit,
    iconLabel: "Skintology",
    title:
      "A web-based expert system for skin type identification and cara recommendations.",
    description:
      "Skintology helps users to identify their skin type and explore recomendations for common skin concerns, providing preliminary guidance before consulting a professional. Developed as a final project for the Expert System Course.",
    techStack:
      "HTML · CSS · JavaScript · Tailwind",
    imageRatio: 16 / 9,
    image: "/projects/Skintology.webp",
    imageAlt: "Skintology expert system interface.",
    githubUrl: "https://github.com/FarhanDzakyA/Sistem-Pakar",
    repositoryVisibility: "public",
  },
  {
    id: "cakescript",
    icon: Cake,
    iconLabel: "CakeScript",
    title:
      "An online cake store with integrated digital payment.",
    description:
      "CakeScript is an online website that enables customers to order cakes and complete online payments through Midtrans payment gateway integration. Developed as a final project for the Advanced Web Programming Course.",
    techStack:
      "Laravel · HTML · CSS · JavaScript · Tailwind · MySQL · Midtrans",
    imageRatio: 16 / 9,
    image: "/projects/CakeScript.webp",
    imageAlt: "CakeScript online cake store interface.",
    githubUrl: "https://github.com/FarhanDzakyA/CakeScript",
    repositoryVisibility: "public",
  },
  {
    id: "sangu",
    icon: Wallet,
    iconLabel: "Sangu",
    title:
      "A personal finance management web application for better everyday money management.",
    description:
      "Sangu helps users track their income and expenses, plan their saving, and gain a clear understanding of their personal finances through a web application. Developed as a final project for the Web Programming Course.",
    techStack:
      "PHP · HTML · CSS · JavaScript · Bootstrap · MySQL",
    imageRatio: 16 / 9,
    image: "/projects/Sangu.webp",
    imageAlt: "Sangu personal finance management interface.",
    githubUrl: "https://github.com/FarhanDzakyA/Sangu",
    repositoryVisibility: "public",
  },
  {
    id: "toolventory",
    icon: Warehouse,
    iconLabel: "Toolventory",
    title:
      "A warehouse management system with inventory reporting and Excel export.",
    description:
      "Toolventory simplifies warehouse inventory management through a web application, allowing users to monitor inventory reports and export them in XLSX format. Developed as a final project for the Information Systems Analysis and Design Course.",
    techStack:
      "PHP · HTML · CSS · JavaScript · Bootstrap · MySQL",
    imageRatio: 16 / 9,
    image: "/projects/Toolventory.webp",
    imageAlt: "Toolventory warehouse management interface.",
    githubUrl: "https://github.com/FarhanDzakyA/Project-ADSI",
    repositoryVisibility: "public",
  }
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
              My projects
            </h2>
            <p className="max-w-[33ch] text-[18px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[20px]">
              A little bit of what I&rsquo;ve been building, learning, and exploring along the way.
            </p>
          </FadeIn>
        ) : null}

        <div className="columns-1 gap-6 md:columns-2 md:gap-7">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border border-foreground/8 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              View all projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const Icon = project.icon;
  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
      className="mb-6 break-inside-avoid md:mb-7"
    >
      <article className="project-card flex flex-col gap-4 rounded-3xl border border-foreground/8 bg-background p-3 sm:p-3.5">
        <header className="flex items-center gap-2.5 px-1 pt-2">
          <span className="border-foreground/10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-background">
            <Icon className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
          </span>
          <span className="text-sm font-medium tracking-tight text-foreground">
            {project.iconLabel}
          </span>
        </header>

        <div
          className="project-card__image ring-foreground/5 relative w-full overflow-hidden rounded-2xl bg-foreground/5 ring-1"
          style={{ aspectRatio: project.imageRatio }}
        >
          <div className="project-card__image-inner">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
              className="object-cover"
              priority={index < 2}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2.5 px-1 pb-1">
          <h3 className="text-[20px] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[22px]">
            {project.title}
          </h3>
          <p className="text-[14px] leading-normal tracking-tight text-foreground/65 sm:text-[15px]">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 px-1 pb-2">
          {project.techStack.split(" · ").map((tech) => (
            <span 
              key={tech}
              className="rounded-md border border-foreground/10 bg-foreground/[0.03] px-2 py-1 text-[11px] font-medium text-foreground/65"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="px-1 pb-1">
          {project.repositoryVisibility === "public" && project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-foreground/10 bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              <Image
                src="/assets/github.svg"
                alt="GitHub logo"
                width={18}
                height={18}
                className="max-h-[18px] max-w-[18px] shrink-0 object-contain dark:invert"
                aria-hidden="true"
              />

              View on GitHub

              <ArrowUpRight 
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-foreground/10 bg-background px-4 py-2.5 text-sm font-medium text-foreground/40"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />

              {project.repositoryVisibility === "private" ? "Private Repository" : "Source Code Unavailable"}
            </button>
          )}
        </div>
      </article>
    </FadeIn>
  );
}
