import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Script from "next/script";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const GTM_ID = "GTM-WDGT2XPV";

export const metadata: Metadata = {
  metadataBase: new URL("https://solar.mavinic.com.br"),
  alternates: {
    canonical: "/",
  },
  title: "Mavinic Solar | Tecnologia e Marketing para Empresas Solares",
  description: "Criação de sites premium, calculadoras inteligentes, automação e SEO focados em escalar as vendas de integradoras fotovoltaicas.",
  manifest: "/manifest.json",
  icons: {
    icon: "/assets/branding/favicon.svg",
    apple: "/assets/branding/favicon.svg",
  },
  openGraph: {
    title: "Mavinic Solar | Agência Tech para o Mercado Solar",
    description: "Transforme a captação da sua integradora com sites de alta conversão e calculadoras fotovoltaicas inteligentes.",
    url: "https://solar.mavinic.com.br",
    siteName: "Mavinic Solar",
    images: [
      {
        url: "/assets/branding/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mavinic Solar — Sites e automações para empresas solares",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mavinic Solar | Tecnologia para Empresas Solares",
    description: "Transforme a captação da sua integradora com sites de alta conversão e calculadoras fotovoltaicas.",
    images: ["/assets/branding/og-image.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Mavinic Solar",
      url: "https://solar.mavinic.com.br",
      logo: "https://solar.mavinic.com.br/assets/branding/og-image.jpg",
    },
    {
      "@type": "WebSite",
      name: "Mavinic Solar",
      url: "https://solar.mavinic.com.br",
      inLanguage: "pt-BR",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {GTM_ID && (
          <Script
            id="gtm-script"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${GTM_ID}');
              `,
            }}
          />
        )}
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#F7C843] focus:text-[#0B1220] focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold"
        >
          Pular para o conteúdo principal
        </a>
        {GTM_ID && (
          <noscript>
            <iframe
              title="Google Tag Manager"
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
