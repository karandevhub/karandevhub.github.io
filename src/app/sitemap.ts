import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { SEO } from "@/constants";
import { appPath, deleteAccountPath, privacyPath, projects, termsPath } from "@/data/projects";

const URL = SEO.url.replace(/\/$/, "");

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const blogPosts = posts.map((post) => ({
    url: `${URL}/blog/${post.slug}`,
    lastModified: new Date(post.date).toISOString().split("T")[0],
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const routes = ["", "/blog", "/projects"].map((route) => ({
    url: `${URL}${route}`,
    lastModified: new Date().toISOString().split("T")[0],
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.9,
  }));

  const appPages = projects.map((p) => ({
    url: `${URL}${appPath(p.slug)}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const privacyPages = projects
    .filter((p) => p.privacy)
    .map((p) => ({
      url: `${URL}${privacyPath(p.slug)}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    }));

  const deletionPages = projects
    .filter((p) => p.accountDeletion)
    .map((p) => ({
      url: `${URL}${deleteAccountPath(p.slug)}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    }));

  const termsPages = projects
    .filter((p) => p.terms)
    .map((p) => ({
      url: `${URL}${termsPath(p.slug)}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    }));

  return [...routes, ...appPages, ...privacyPages, ...termsPages, ...deletionPages, ...blogPosts];
}
