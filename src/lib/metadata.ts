import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./constants";

export function buildMetadata(params: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${SITE_URL}${params.path}`;
  return {
    title: params.title,
    description: params.description,
    alternates: { canonical: url },
    openGraph: {
      title: params.title,
      description: params.description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_GB",
    },
    twitter: {
      card: "summary_large_image",
      title: params.title,
      description: params.description,
    },
  } as Metadata;
}
