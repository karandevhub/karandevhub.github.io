import type { Project } from "@/types";
import { deleteAccountPath, privacyUrlOf, termsPath } from "@/data/projects";

export interface AppLink {
  label: string;
  href: string;
  primary: boolean;
  external: boolean;
}

export function appLinksOf(project: Project): AppLink[] {
  const { playStore, appStore, website } = project.links;
  const candidates: [string, string | undefined, boolean][] = [
    ["Google Play", playStore, true],
    ["App Store", appStore, true],
    ["Website", website, false],
    ["Privacy policy", privacyUrlOf(project), false],
    ["Terms", project.terms ? termsPath(project.slug) : undefined, false],
    [
      "Delete account",
      project.accountDeletion ? deleteAccountPath(project.slug) : undefined,
      false,
    ],
  ];
  return candidates.flatMap(([label, href, primary]) =>
    href ? [{ label, href, primary, external: href.startsWith("http") }] : [],
  );
}
