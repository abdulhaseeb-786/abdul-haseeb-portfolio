import type { Metadata } from "next";
import { Github, Mail, MessageSquare, Phone } from "lucide-react";
import { FadeIn, SectionHeading } from "@/components/motion";
import { ButtonLink } from "@/components/cards";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Abdul Haseeb Ahmed for collaborations, research opportunities, or engineering roles.",
};

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    description: "Best for professional inquiries, collaborations, and opportunities.",
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
    description: "Available for calls during business hours (PKT, UTC+5).",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "@AbdulHaseebGH",
    href: siteConfig.github,
    description: "Explore my open-source projects and contributions.",
    external: true,
  },
  {
    icon: MessageSquare,
    label: "Ask Abdul AI",
    value: "Coming Soon",
    href: "#",
    description:
      "An AI assistant that answers questions about my projects and research. Planned for Phase 4.",
    disabled: true,
  },
];

export default function ContactPage() {
  return (
    <section className="section-padding container-max py-16 sm:py-24">
      <SectionHeading
        title="Contact"
        subtitle="Interested in collaborating, discussing research, or exploring opportunities? I'd love to hear from you."
        className="mb-4"
      />
      <FadeIn>
        <p className="mb-12 text-sm text-muted-foreground">
          {siteConfig.location} · {siteConfig.identity.join(" · ")}
        </p>
      </FadeIn>

      <div className="grid gap-6 sm:grid-cols-2">
        {contactMethods.map((method, i) => {
          const Icon = method.icon;
          const content = (
            <div
              className={`h-full rounded-lg border border-border bg-card p-6 transition-all duration-300 ${
                method.disabled
                  ? "opacity-60"
                  : "hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
              }`}
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <Icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="font-semibold">{method.label}</h3>
              <p className="mt-1 text-sm text-accent">{method.value}</p>
              <p className="mt-3 text-sm text-muted-foreground">
                {method.description}
              </p>
            </div>
          );

          return (
            <FadeIn key={method.label} delay={i * 0.1}>
              {method.disabled ? (
                content
              ) : (
                <a
                  href={method.href}
                  target={method.external ? "_blank" : undefined}
                  rel={method.external ? "noopener noreferrer" : undefined}
                  className="block h-full"
                >
                  {content}
                </a>
              )}
            </FadeIn>
          );
        })}
      </div>

      <FadeIn className="mt-16">
        <div className="rounded-lg border border-border bg-card/50 p-8 text-center">
          <h3 className="text-lg font-semibold">Send a Message</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Reach out via email or phone. A contact form will be added in a
            future update.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <ButtonLink href={`mailto:${siteConfig.email}`}>
              <Mail className="h-4 w-4" />
              {siteConfig.email}
            </ButtonLink>
            <ButtonLink href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} variant="secondary">
              <Phone className="h-4 w-4" />
              {siteConfig.phone}
            </ButtonLink>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
