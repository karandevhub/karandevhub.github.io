import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail } from "lucide-react";
import { SEO } from "@/constants";
import { deleteAccountPath, projects, supportEmailOf } from "@/data/projects";

const withDeletion = projects.filter((p) => p.accountDeletion);

const findProject = (slug: string) => withDeletion.find((p) => p.slug === slug);

export function generateStaticParams() {
  return withDeletion.map((p) => ({ slug: p.slug }));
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
    title: `Delete your ${project.title} account`,
    description: `How to delete your ${project.title} account and data.`,
    alternates: { canonical: `${SEO.url.replace(/\/$/, "")}${deleteAccountPath(slug)}` },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 font-display text-xl font-semibold text-text-primary">{title}</h2>
      {children}
    </section>
  );
}

export default async function DeleteAccountPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project?.accountDeletion) {
    notFound();
  }
  const deletion = project.accountDeletion;
  const email = supportEmailOf(project);
  const mailto = `mailto:${email}?subject=${encodeURIComponent(deletion.requestSubject)}`;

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
            Delete your {project.title} account
          </h1>
        </div>

        <p className="leading-relaxed text-text-secondary">
          {project.title} is made by {SEO.author}. You can ask us to delete your {project.title} account
          and the personal information linked to it at any time.
        </p>

        <Section title="How to request deletion">
          <ol className="list-decimal space-y-2 pl-5 leading-relaxed text-text-secondary">
            <li>
              Email <span className="text-text-primary">{email}</span> from the email
              address you use to sign in to {project.title}.
            </li>
            <li>
              Use the subject <span className="text-text-primary">&ldquo;{deletion.requestSubject}&rdquo;</span>.
            </li>
            <li>
              We will confirm by email and delete your account within {deletion.responseDays} days.
            </li>
          </ol>
          <a
            href={mailto}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-bg-primary transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" />
            Email a deletion request
          </a>
        </Section>

        <Section title="What we delete">
          <ul className="list-disc space-y-2 pl-5 leading-relaxed text-text-secondary">
            {deletion.deleted.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>

        <Section title="What we keep">
          <ul className="list-disc space-y-2 pl-5 leading-relaxed text-text-secondary">
            {deletion.kept.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      </article>
    </main>
  );
}
