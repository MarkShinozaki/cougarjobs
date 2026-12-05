import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AuthGate } from "@/components/auth/AuthGate";
import { SessionProvider } from "@/components/auth/SessionProvider";
import { themeColors, themeInitScript } from "@/lib/theme";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const description =
  "Browse sample jobs in Seattle and the Pacific Northwest, and find relatable professionals to connect with on LinkedIn — built for WSU students and alumni.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Cougar Jobs",
    template: "%s · Cougar Jobs",
  },
  description,
  applicationName: "Cougar Jobs",
  manifest: "/manifest.json",
  openGraph: {
    title: "Cougar Jobs",
    description,
    siteName: "Cougar Jobs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cougar Jobs",
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: themeColors.light,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="page-shell min-h-screen antialiased">
        <SessionProvider>
          <AuthGate>{children}</AuthGate>
        </SessionProvider>
      </body>
    </html>
  );
}
