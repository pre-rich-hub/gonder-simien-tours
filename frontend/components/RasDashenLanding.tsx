import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "@/components/Icon";
import { PageShell } from "@/components/PageShell";
import {
  AtAGlance,
  EditorialHero,
  Faq,
  FeatureGrid,
  PageLinks,
  PlanningCall,
  SectionIntro,
  StorySection,
} from "@/components/Editorial";
import { breadcrumbJsonLd, destinationJsonLd, faqPageJsonLd, jsonLdScript } from "@/lib/seo";
import type { AppLocale } from "@/i18n/routing";
import {
  RAS_DASHEN_CERTIFICATES_LIVE,
  rasDashenPhotos as photos,
  type RasDashenLanding as Content,
} from "@/lib/ras-dashen-landing";

export async function RasDashenLanding({
  content: c,
  locale,
  path,
  fallbackImage,
}: {
  content: Content;
  locale: AppLocale;
  path: string;
  fallbackImage?: { src: string; alt: string };
}) {
  const t = await getTranslations("destination");
  const tCommon = await getTranslations("common");
  const hero = photos.hero ?? (fallbackImage?.src ? fallbackImage : undefined);

  return (
    <PageShell lightHeader={!hero}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript({
            "@context": "https://schema.org",
            "@graph": [
              destinationJsonLd({
                name: "Ras Dashen",
                description: c.seoDescription,
                path,
                locale,
                image: hero?.src,
                location: "Simien Mountains National Park, Ethiopia",
                alternateName: ["Ras Dejen"],
              }),
              breadcrumbJsonLd([
                { name: tCommon("home"), path: "/", locale },
                { name: t("simienEyebrow"), path: "/simien-mountains", locale },
                { name: "Ras Dashen", path, locale },
              ]),
              faqPageJsonLd(c.faq.map((item) => ({ question: item.q, answer: item.a }))),
            ],
          }),
        }}
      />

      <EditorialHero
        eyebrow={c.eyebrow}
        title={c.title}
        accent={c.accent}
        lead={c.lead}
        image={hero}
        parent={{ label: t("simienEyebrow"), href: "/simien-mountains" }}
      />
      <AtAGlance facts={c.facts} />
      <PageLinks items={c.nav} />

      <StorySection id="about" tag={c.about.tag} title={c.about.title} accent={c.about.accent} paragraphs={c.about.paragraphs} />

      <section className="section section--paper" id="why">
        <div className="shell">
          <SectionIntro tag={c.why.tag} title={c.why.title} accent={c.why.accent} />
          <FeatureGrid items={c.why.items} />
        </div>
      </section>

      <StorySection id="team" tag={c.team.tag} title={c.team.title} accent={c.team.accent} paragraphs={c.team.paragraphs} image={photos.team}>
        <ul className="editorial-list">{c.team.roles.map((role) => <li key={role}>{role}</li>)}</ul>
        <p><em>{c.team.closing}</em></p>
      </StorySection>

      <StorySection id="route" tag={c.route.tag} title={c.route.title} accent={c.route.accent} paragraphs={c.route.paragraphs} image={photos.summitDay} paper>
        <p className="content-note">{c.route.note}</p>
      </StorySection>

      <section className="section" id="options">
        <div className="shell">
          <SectionIntro tag={c.options.tag} title={c.options.title} accent={c.options.accent} />
          <FeatureGrid items={c.options.items} columns={2} />
          <p className="content-note">{c.options.note}</p>
        </div>
      </section>

      <StorySection id="difficulty" tag={c.difficulty.tag} title={c.difficulty.title} accent={c.difficulty.accent} paragraphs={c.difficulty.paragraphs} paper>
        <p><strong>{c.difficulty.suitedTitle}</strong></p>
        <ul className="editorial-list">{c.difficulty.suited.map((item) => <li key={item}>{item}</li>)}</ul>
        <p>{c.difficulty.beginners}</p>
      </StorySection>

      <section className="section" id="seasons">
        <div className="shell">
          <SectionIntro tag={c.seasons.tag} title={c.seasons.title} accent={c.seasons.accent} />
          <FeatureGrid items={c.seasons.items} columns={2} />
          <p className="content-note">{c.seasons.note}</p>
        </div>
      </section>

      <StorySection id="preparation" tag={c.preparation.tag} title={c.preparation.title} accent={c.preparation.accent} paragraphs={[]} paper>
        <ul className="editorial-list">{c.preparation.training.map((item) => <li key={item}>{item}</li>)}</ul>
        <p><strong>{c.preparation.packingTitle}</strong></p>
        <ul className="editorial-list">{c.preparation.packing.map((item) => <li key={item}>{item}</li>)}</ul>
        {c.preparation.altitude.map((item) => <p key={item}>{item}</p>)}
      </StorySection>

      {RAS_DASHEN_CERTIFICATES_LIVE && (
        <StorySection id="certificate" tag={c.certificate.tag} title={c.certificate.title} accent={c.certificate.accent} paragraphs={c.certificate.paragraphs} image={photos.certificate}>
          <ul className="editorial-list">{c.certificate.contents.map((item) => <li key={item}>{item}</li>)}</ul>
        </StorySection>
      )}

      <StorySection id="responsible" tag={c.responsible.tag} title={c.responsible.title} accent={c.responsible.accent} paragraphs={[]} paper={RAS_DASHEN_CERTIFICATES_LIVE}>
        <ul className="editorial-list">{c.responsible.items.map((item) => <li key={item}>{item}</li>)}</ul>
      </StorySection>

      <section className={`section ${RAS_DASHEN_CERTIFICATES_LIVE ? "" : "section--paper"}`} id="faq">
        <div className="shell editorial-grid">
          <SectionIntro tag={c.faqTag} title={c.faqTitle} accent={c.faqAccent} />
          <Faq items={c.faq} id="ras-dashen-faq" />
        </div>
      </section>

      <PlanningCall title={c.callTitle} eyebrow={c.callEyebrow} label={c.callLabel} experience="ras-dashen" />

      <p className="shell dest-back">
        <Link className="text-link" href="/simien-mountains">
          {t("backSimien")} <ArrowUpRight />
        </Link>
      </p>
    </PageShell>
  );
}
