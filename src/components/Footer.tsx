import { ArrowUp, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { salon, getEmailHref, getPhoneHref } from "../data/salon";

function isMapsUrl(url: string) {
  return /google\.(com|co\.\w+)\/maps|maps\.app\.goo\.gl|maps\.google/i.test(url);
}

function isEmbedUrl(url: string) {
  return /\/embed|output=embed/i.test(url);
}

export function Footer() {
  const phoneHref = getPhoneHref();
  const emailHref = getEmailHref();
  const maps = salon.mapsUrl && isMapsUrl(salon.mapsUrl) ? salon.mapsUrl : "";
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-grad-plum-espresso text-ivory">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-12 lg:py-24">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-serif text-4xl tracking-[0.18em] uppercase md:text-5xl">
              {salon.name}
            </p>
            <p className="mt-8 max-w-sm font-serif text-2xl italic leading-snug text-champagne">
              Beauty is not just a look.
              <br />
              It&apos;s a feeling.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Visit</p>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-champagne/80">
                <p className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  {maps ? (
                    <a href={maps} target="_blank" rel="noopener noreferrer">
                      {salon.address}
                    </a>
                  ) : (
                    <span>{salon.address}</span>
                  )}
                </p>
                <p className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  {phoneHref ? (
                    <a href={phoneHref}>{salon.phone}</a>
                  ) : (
                    <span>{salon.phone}</span>
                  )}
                </p>
                <p className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  {emailHref ? (
                    <a href={emailHref}>{salon.email}</a>
                  ) : (
                    <span>{salon.email}</span>
                  )}
                </p>
                <p className="flex gap-3">
                  <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  {salon.instagramUrl ? (
                    <a
                      href={salon.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {salon.instagramHandle}
                    </a>
                  ) : (
                    <span>{salon.instagramHandle}</span>
                  )}
                </p>
              </div>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold">
                Google Maps
              </p>
              {maps ? (
                <a
                  href={maps}
                  className="mt-4 inline-block text-sm text-champagne/80 underline decoration-gold/40 underline-offset-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open location
                </a>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-champagne/70">
                  [ADD GOOGLE MAPS LINK] in src/data/salon.ts — an embed appears
                  only when a valid Maps URL is provided.
                </p>
              )}
              {maps && isEmbedUrl(maps) ? (
                <div className="mt-6 aspect-[4/3] overflow-hidden grayscale">
                  <iframe
                    title="Salon location"
                    src={maps}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-ivory/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-[11px] uppercase tracking-[0.22em] text-champagne/50">
            © {year} {salon.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-gold"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
