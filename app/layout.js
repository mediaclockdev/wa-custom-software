import config from "@config/config.json";
import ClientShell from "@layouts/components/ClientShell";
import JsonLd from "@layouts/components/JsonLd";
import { graph, organizationSchema, websiteSchema } from "@lib/utils/schema";
import { siteUrl } from "@lib/utils/seo";
import "../styles/style.scss";
import { Instrument_Sans } from "next/font/google";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
});

const { meta_description, meta_author, meta_image } = config.metadata;

// Site-wide defaults. Each page overrides title/description via generateMetadata.
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: config.site.title,
    template: `%s | ${config.site.title}`,
  },
  description: meta_description,
  authors: [{ name: meta_author }],
  icons: { icon: config.site.favicon },
  openGraph: {
    type: "website",
    siteName: config.site.title,
    locale: "en_AU",
    images: [meta_image],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU" className={instrumentSans.variable}>
      <head>
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-41GB9NCN85"></script>
        <script dangerouslySetInnerHTML={{ __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-41GB9NCN85');` }} />
        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-WNV8FQMP');` }} />
      </head>
      <body>
        <JsonLd data={graph(organizationSchema(), websiteSchema())} />
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
