import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1e293b" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://dinheiroagora.xdeals.online"),
  
  title: {
    default: "DINHEIRO AGORA | Receba até R$ 5.000 via PIX em 2026",
    template: "%s | DINHEIRO AGORA"
  },
  
  description: "Receba transferências instantâneas via PIX. Invista a partir de R$ 80 e receba até 10x de retorno. Programa de afiliados com 20% de comissão vitalícia. Seguro, rápido e confiável.",
  
  keywords: [
    "dinheiro online",
    "pix instantâneo",
    "investimento digital",
    "renda extra",
    "trabalhar em casa",
    "afiliados brasil",
    "ganhar dinheiro",
    "transferência pix",
    "lucro rápido",
    "comissão vitalícia",
    "renda passiva",
    "negócio digital"
  ],
  
  authors: [{ name: "XDeals Brasil", url: "https://xdeals.online" }],
  creator: "XDeals Brasil",
  publisher: "DINHEIRO AGORA",
  
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#22c55e" },
    ],
  },
  
  manifest: "/manifest.json",
  
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://dinheiroagora.xdeals.online",
    siteName: "DINHEIRO AGORA",
    title: "DINHEIRO AGORA | Receba até R$ 5.000 via PIX",
    description: "Invista a partir de R$ 80 e receba até 10x de retorno via PIX. Programa de afiliados com 20% de comissão.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DINHEIRO AGORA - Transferências PIX Instantâneas",
        type: "image/png",
      },
      {
        url: "/og-image-square.png",
        width: 600,
        height: 600,
        alt: "DINHEIRO AGORA Logo",
        type: "image/png",
      },
    ],
  },
  
  twitter: {
    card: "summary_large_image",
    site: "@xdealsbrasil",
    creator: "@xdealsbrasil",
    title: "DINHEIRO AGORA | Receba até R$ 5.000 via PIX",
    description: "Invista a partir de R$ 80 e receba até 10x de retorno via PIX. Comissão vitalícia de 20% para afiliados.",
    images: ["/og-image.png"],
  },
  
  alternates: {
    canonical: "https://dinheiroagora.xdeals.online",
    languages: {
      "pt-BR": "https://dinheiroagora.xdeals.online",
    },
  },
  
  category: "finance",
  
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "DINHEIRO AGORA",
    "application-name": "DINHEIRO AGORA",
    "msapplication-TileColor": "#22c55e",
    "msapplication-config": "/browserconfig.xml",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="apple-itunes-app" content="app-id=dinheiro-agora" />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased bg-white text-slate-900 selection:bg-blue-600 selection:text-white`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
