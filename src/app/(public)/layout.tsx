import type { ReactNode } from "react";
import Script from "next/script";
import { Suspense } from "react";
import { JsonLd } from "@/components/seo/json-ld";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { getGoogleTagManagerId } from "@/lib/analytics/google-tag-manager";
import { createLocalBusinessJsonLd } from "@/lib/seo/json-ld";
import { getSiteUrl } from "@/lib/seo/site-url";
import { getPublicSiteContent } from "@/lib/site-content/data";
import { getDefaultSiteContent } from "@/lib/site-content/defaults";

async function DynamicSiteHeader() {
  return <SiteHeader content={await getPublicSiteContent()} />;
}

async function DynamicSiteFooter() {
  return <SiteFooter content={await getPublicSiteContent()} />;
}

async function DynamicSkipLink() {
  const content = await getPublicSiteContent();
  return (
    <a className="site-skip-link" href="#main-content">
      {content["global.skipLink"]}
    </a>
  );
}

export default function PublicLayout({ children }: { children: ReactNode }) {
  const siteUrl = getSiteUrl();
  const defaultContent = getDefaultSiteContent();
  const googleTagManagerId = getGoogleTagManagerId();

  return (
    <>
      {googleTagManagerId ? (
        <>
          <Script
            id="google-tag-manager"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${googleTagManagerId}');`,
            }}
          />
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${googleTagManagerId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      ) : null}
      <div className="site-shell">
        {siteUrl ? (
          <JsonLd schema={createLocalBusinessJsonLd(siteUrl.toString())} />
        ) : null}
        <Suspense
          fallback={
            <a className="site-skip-link" href="#main-content">
              {defaultContent["global.skipLink"]}
            </a>
          }
        >
          <DynamicSkipLink />
        </Suspense>
        <Suspense fallback={<SiteHeader content={defaultContent} />}>
          <DynamicSiteHeader />
        </Suspense>
        {children}
        <Suspense fallback={<SiteFooter content={defaultContent} />}>
          <DynamicSiteFooter />
        </Suspense>
      </div>
    </>
  );
}
