import { getSiteUrl, siteConfig } from "@/lib/data";

export function JsonLd() {
  const url = getSiteUrl();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url,
    email: siteConfig.email,
    jobTitle: "AI Engineer & Software Developer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "FAST – National University of Computer and Emerging Sciences",
    },
    sameAs: [siteConfig.github],
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Software Engineering",
      "Computer Vision",
      "Natural Language Processing",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
