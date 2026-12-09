import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SEO } from "@/constants";
import { projects, supportEmailOf, termsPath } from "@/data/projects";

const withTerms = projects.filter((p) => p.terms);

const findProject = (slug: string) => withTerms.find((p) => p.slug === slug);

export function generateStaticParams() {
  return withTerms.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) {
    return { title: "Not Found" };
  }
  return {
    title: `${project.title} Terms and Conditions`,
    description: `The terms for using ${project.title}.`,
    alternates: { canonical: `${SEO.url.replace(/\/$/, "")}${termsPath(slug)}` },
  };
}

export default async function TermsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project?.terms) {
    notFound();
  }
  const sections = [
    ...project.terms.sections,
    {
      heading: "Contact",
      body: `If you have any questions about these terms, contact us at ${supportEmailOf(project)}.`,
    },
  ];

  return (
    <main className="min-h-screen bg-bg-primary px-6 pb-24 pt-32 lg:px-10">
      <article className="mx-auto max-w-2xl">
        <Link
          href={`/apps/${project.slug}`}
          className="mb-10 inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          {project.title}
        </Link>

        <div className="mb-8 flex items-center gap-4">
          <img src={project.icon} alt="" className="h-14 w-14 rounded-[28%]" />
          <h1 className="font-display text-3xl font-semibold text-text-primary md:text-4xl">
            {project.title} Terms and Conditions
          </h1>
        </div>
        <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
          Last updated: {project.terms.lastUpdated}
        </p>

        {sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="mb-3 font-display text-xl font-semibold text-text-primary">{section.heading}</h2>
            <p className="leading-relaxed text-text-secondary">{section.body}</p>
          </section>
        ))}
      </article>
    </main>
  );
}
