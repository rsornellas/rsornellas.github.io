import type { Metadata, Viewport } from "next";
import { Anton, JetBrains_Mono, Sora } from "next/font/google";
import { pt } from "@/content/pt";
import { site } from "@/content/site";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: pt.meta.title,
  description: pt.meta.description,
  keywords: [
    "Tech Lead",
    "Full Stack",
    "Desenvolvedor Sênior",
    "Node.js",
    "NestJS",
    "React",
    "Next.js",
    "AWS",
    "Fintech",
    "Florianópolis",
  ],
  authors: [{ name: site.name, url: site.linkedin }],
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    alternateLocale: ["en_US"],
    title: pt.meta.title,
    description: pt.meta.description,
    siteName: site.name,
  },
  twitter: { card: "summary_large_image", title: pt.meta.title, description: pt.meta.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0a0a0a", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${anton.variable} ${sora.variable} ${jetbrains.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
