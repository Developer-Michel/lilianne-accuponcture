import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WellnessSite } from "@/components/wellness-site";
import {
  BOOKING_URL,
  BUSINESS_EMAIL,
  BUSINESS_NAME,
  BUSINESS_PHONE,
  GOOGLE_BUSINESS_URL,
  PRACTITIONER_NAME,
} from "@/lib/links";
import { siteImages } from "@/lib/site-images.mjs";
import { SITE_URL } from "@/lib/site-url";
import { translations, type Locale } from "@/lib/translations";

type PageProps = { params: Promise<{ lang: string }> };

function getLocale(lang: string): Locale | null {
  if (lang === "en" || lang === "fr") return lang;
  return null;
}

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "fr" }];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const locale = getLocale(lang);

  if (!locale) return {};

  const { metaTitle, metaDescription, metaKeywords, shareImageAlt } =
    translations[locale];
  const isFrench = locale === "fr";
  const pagePath = `/${locale}`;
  const facebookAppId = process.env.NEXT_PUBLIC_FACEBOOK_APP_ID;

  return {
    title: { absolute: metaTitle },
    description: metaDescription,
    keywords: metaKeywords,
    authors: [{ name: PRACTITIONER_NAME }],
    publisher: PRACTITIONER_NAME,

    alternates: {
      canonical: pagePath,
      languages: {
        en: "/en",
        fr: "/fr",
        "en-CA": "/en",
        "fr-CA": "/fr",
        "x-default": "/fr",
      },
    },

    other: {
      telephone: BUSINESS_PHONE,
      email: BUSINESS_EMAIL,
    },

    openGraph: {
      type: "website",
      locale: isFrench ? "fr_CA" : "en_CA",
      alternateLocale: [isFrench ? "en_CA" : "fr_CA"],
      url: pagePath,
      siteName: BUSINESS_NAME,
      title: metaTitle,
      description: metaDescription,
      images: [
        {
          url: siteImages.share,
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: shareImageAlt,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [{ url: siteImages.share, alt: shareImageAlt }],
    },

    ...(facebookAppId && {
      facebook: { appId: facebookAppId },
    }),

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    category: isFrench ? "Santé et bien-être" : "Health and wellness",
  };
}
export default async function Page({ params }: PageProps) {
  const locale = getLocale((await params).lang);
  if (!locale) notFound();
  const copy = translations[locale];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#business`,
        name: BUSINESS_NAME,
        alternateName: PRACTITIONER_NAME,
        url: `${SITE_URL}/${locale}`,
        description: copy.metaDescription,
        image: `${SITE_URL}${siteImages.portrait}`,
        logo: `${SITE_URL}${siteImages.logo}`,
        telephone: BUSINESS_PHONE,
        email: BUSINESS_EMAIL,
        hasMap: GOOGLE_BUSINESS_URL,
        sameAs: [GOOGLE_BUSINESS_URL],
        potentialAction: {
          "@type": "ReserveAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: BOOKING_URL,
          },
        },
        address: {
          "@type": "PostalAddress",
          ...copy.practiceLocations[0].addressDetails,
        },
        areaServed: {
          "@type": "City",
          name: "Salaberry-de-Valleyfield",
        },
        knowsLanguage: ["fr-CA", "en-CA"],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: BUSINESS_PHONE,
          email: BUSINESS_EMAIL,
          availableLanguage: ["French", "English"],
        },
      },
      ...copy.practiceLocations.map((location) => ({
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#${location.id}`,
        name: `${BUSINESS_NAME} - ${location.name}`,
        url: `${SITE_URL}/${locale}`,
        address: {
          "@type": "PostalAddress",
          ...location.addressDetails,
        },
        ...(location.phone && {
          telephone: `+1${location.phone.replace(/\D/g, "")}`,
        }),
        hasMap: location.mapsUrl,
      })),
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <WellnessSite locale={locale} />
    </>
  );
}
