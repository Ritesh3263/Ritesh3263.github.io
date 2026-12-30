import type { Metadata } from "next";
import { origin, person, title, description } from "@/data/content";

export function meta(name: string, text: string, path: string): Metadata {
  return {
    title: name,
    description: text,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title: name,
      description: text,
      siteName: person.name,
      images: [{ url: "/share.jpg", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title: name, description: text, images: ["/share.jpg"] },
  };
}
