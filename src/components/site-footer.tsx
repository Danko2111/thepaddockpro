import Image from "next/image";
import Link from "next/link";
import { footerNav } from "@/config/nav";
import { site, fullAddress } from "@/config/site";
import { Container } from "./ui/container";
import { GoogleRating } from "./google-rating";

const DAY_ABBR: Record<string, string> = {
  Monday: "Mon", Tuesday: "Tue", Wednesday: "Wed", Thursday: "Thu",
  Friday: "Fri", Saturday: "Sat", Sunday: "Sun",
};

function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour}${suffix}` : `${hour}:${String(m).padStart(2, "0")}${suffix}`;
}

const formatDays = (days: readonly string[]) =>
  days.length === 1 ? DAY_ABBR[days[0]] : `${DAY_ABBR[days[0]]}–${DAY_ABBR[days[days.length - 1]]}`;

export function SiteFooter() {
  const socials = Object.entries(site.social).filter(([, url]) => url);

  return (
    <footer className="border-t border-white/10 bg-navy-deep">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
          {/* Canonical NAP — must match the Google Business Profile exactly */}
          <div>
            <div className="flex items-center gap-4">
              <Image src="/brand/logo.png" alt="" width={512} height={512} className="h-24 w-24 shrink-0 object-contain" />
              <Image
                src="/brand/wordmark.png"
                alt={site.name}
                width={921}
                height={125}
                sizes="17rem"
                className="h-auto w-full min-w-0 max-w-[17rem]"
              />
            </div>

            <address className="mt-7 space-y-1 text-sm not-italic leading-relaxed text-mist">
              <div className="text-chalk">
                {site.address.street}{site.address.unit && `, ${site.address.unit}`}
              </div>
              <div>{site.address.city}, {site.address.region} {site.address.postalCode}</div>
              <div className="pt-3">
                <a href={site.phoneHref} className="text-chalk transition-colors hover:text-white">
                  {site.phone}
                </a>
              </div>
              <div>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
                  {site.email}
                </a>
              </div>
            </address>

            <GoogleRating className="mt-7" compact />

            {socials.length > 0 && (
              <ul className="mt-7 flex flex-wrap gap-4 text-sm">
                {socials.map(([name, url]) => (
                  <li key={name}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-mist capitalize underline-offset-4 transition-colors hover:text-white hover:underline"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {footerNav.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <h2 className="text-sm font-bold text-white">{column.heading}</h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-mist transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="text-sm font-bold text-white">Opening hours</h2>
            <dl className="mt-5 space-y-2 text-sm">
              {site.hours.map((row) => (
                <div key={row.days.join()} className="flex justify-between gap-4">
                  <dt className="text-mist">{formatDays(row.days)}</dt>
                  <dd className="tabular text-chalk">
                    {formatTime(row.opens)} – {formatTime(row.closes)}
                  </dd>
                </div>
              ))}
              {site.closedDays.map((day) => (
                <div key={day} className="flex justify-between gap-4">
                  <dt className="text-mist">{DAY_ABBR[day]}</dt>
                  <dd className="text-mist/70">Closed</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-mist/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}, {fullAddress}
          </p>
          <Link href="/privacy" className="transition-colors hover:text-white">
            Privacy policy
          </Link>
        </div>
      </Container>
    </footer>
  );
}
