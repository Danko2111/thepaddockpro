import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/ui/container";
import { privacySections, privacyUpdated } from "@/config/privacy";
import { site, fullAddress } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

const trail = [
  { name: "Home", path: "/" },
  { name: "Privacy policy", path: "/privacy" },
];

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} in ${site.address.city}, ${site.address.region} collects, uses and protects the personal information you send through this website.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        breadcrumbs={trail}
        title="Privacy policy"
        lede={`What happens to the details you send us, in plain English. Last updated ${privacyUpdated}.`}
      />

      <section className="concrete py-20 sm:py-28">
        <Container>
          <div className="max-w-[68ch] space-y-14">
            {privacySections.map((section) => (
              <article key={section.heading}>
                <h2 className="text-2xl tracking-[-0.02em]">{section.heading}</h2>
                <div className="mt-5 space-y-4 leading-relaxed text-slate">
                  {section.body.map((block, i) =>
                    typeof block === "string" ? (
                      <p key={i}>{block}</p>
                    ) : (
                      <ul key={i} className="list-disc space-y-2 pl-5">
                        {block.list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ),
                  )}
                </div>
              </article>
            ))}

            <article>
              <h2 className="text-2xl tracking-[-0.02em]">Contact us</h2>
              <div className="mt-5 space-y-4 leading-relaxed text-slate">
                <p>For any question about your personal information, or to make a request, contact us:</p>
                <address className="not-italic">
                  {site.legalName}
                  <br />
                  {fullAddress}
                  <br />
                  <a href={`mailto:${site.email}`} className="text-link">
                    {site.email}
                  </a>
                  <br />
                  <a href={site.phoneHref} className="text-link">
                    {site.phone}
                  </a>
                </address>
              </div>
            </article>
          </div>
        </Container>
      </section>

      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}
