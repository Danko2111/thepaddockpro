import { QuoteForm } from "@/components/quote/quote-form";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/ui/container";
import { GoogleRating } from "@/components/google-rating";
import { site, fullAddress } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

const trail = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export const metadata = buildMetadata({
  title: "Request a Quote — Langley, BC",
  description: `Get a vehicle wrap, PPF or fleet graphics quote from ${site.name} in ${site.address.city}, ${site.address.region}. Send your vehicle and coverage and we come back within one business day.`,
  path: "/contact",
});

const DAY_ABBR: Record<string, string> = {
  Monday: "Mon", Tuesday: "Tue", Wednesday: "Wed", Thursday: "Thu",
  Friday: "Fri", Saturday: "Sat", Sunday: "Sun",
};

const to12h = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}${m ? `:${String(m).padStart(2, "0")}` : ""}${h >= 12 ? "pm" : "am"}`;
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={trail}
        title={<>Tell us about the <span className="accent">vehicle</span></>}
        lede="The more you give us up front, the closer the first number is to the final one. Every enquiry is read by a person, and we normally reply within one business day."
        image={{ src: "/gallery/fleet/05-paddock-pro-ford-transit-shop-van-wrap.jpg" }}
        imagePosition="40% 30%"
      />

      <section className="bay py-16 sm:py-24">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-20">
            <div>
              <QuoteForm />
            </div>

            <aside className="space-y-10 lg:border-l lg:border-hairline lg:pl-10">
              <div>
                <h2 className="text-sm font-bold tracking-normal text-white">Rather just call</h2>
                <a
                  href={site.phoneHref}
                  className="mt-3 block text-3xl font-extrabold tracking-[-0.02em] tabular transition-colors hover:text-haze"
                >
                  {site.phone}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-3 block text-sm text-mist transition-colors hover:text-white"
                >
                  {site.email}
                </a>
                <GoogleRating className="mt-5" compact />
              </div>

              <div>
                <h2 className="text-sm font-bold tracking-normal text-white">The shop</h2>
                <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-fog">
                  <div className="text-chalk">
                    {site.address.street}
                    {site.address.unit && `, ${site.address.unit}`}
                  </div>
                  <div>
                    {site.address.city}, {site.address.region} {site.address.postalCode}
                  </div>
                </address>
                {site.mapsLink && (
                  <a
                    href={site.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link mt-4 inline-block text-sm"
                  >
                    Directions
                  </a>
                )}
              </div>

              <div>
                <h2 className="text-sm font-bold tracking-normal text-white">Hours</h2>
                <dl className="mt-4 space-y-2 text-sm">
                  {site.hours.map((row) => (
                    <div key={row.days.join()} className="flex justify-between gap-4 border-b border-hairline pb-2">
                      <dt className="text-fog">
                        {row.days.length > 1
                          ? `${DAY_ABBR[row.days[0]]}–${DAY_ABBR[row.days[row.days.length - 1]]}`
                          : DAY_ABBR[row.days[0]]}
                      </dt>
                      <dd className="tabular text-chalk">
                        {to12h(row.opens)} – {to12h(row.closes)}
                      </dd>
                    </div>
                  ))}
                  {site.closedDays.map((day) => (
                    <div key={day} className="flex justify-between gap-4 border-b border-hairline pb-2">
                      <dt className="text-fog">{DAY_ABBR[day]}</dt>
                      <dd className="text-fog-dim">Closed</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <h2 className="text-sm font-bold tracking-normal text-white">Service area</h2>
                <p className="mt-4 text-sm leading-relaxed text-fog">
                  {site.serviceArea.join(" · ")} and the surrounding area. Commercial fleets collected and
                  returned by arrangement.
                </p>
              </div>

              {/* Desktop only: on phones this lands below the form, after it's been sent */}
              <div className="hidden rounded-2xl border border-white/10 bg-navy-2 p-6 lg:block">
                <h2 className="text-sm font-bold tracking-normal text-white">Photos help</h2>
                <p className="mt-3 text-sm leading-relaxed text-fog">
                  Add a three-quarter front, a straight side, and close-ups of any damage or previous paintwork
                  to the form. It is the difference between a range and a firm price.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Map — loaded lazily so it costs nothing on Core Web Vitals */}
      {site.mapEmbedUrl && (
        <section className="border-t border-hairline">
          <h2 className="sr-only">Shop location map</h2>
          <iframe
            src={site.mapEmbedUrl}
            title={`Map showing ${site.name} at ${fullAddress}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[420px] w-full grayscale-[0.6] contrast-[1.1]"
          />
        </section>
      )}

      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}
