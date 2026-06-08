import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";



export const metadata: Metadata = {
  title: 'LA Roof Services | Premium Roofing Solutions for Southern California',
  description: 'LA Roof Services provides expert roof repairs, inspections, and complete replacements for homes and businesses across Los Angeles. Protecting Homes. Elevating Properties. Building Trust.',
  openGraph: {
    "title": "LA Roof Services | Premium Roofing Solutions for Southern California",
    "description": "LA Roof Services provides expert roof repairs, inspections, and complete replacements for homes and businesses across Los Angeles. Protecting Homes. Elevating Properties. Building Trust.",
    "url": "https://www.laroofservices.com",
    "siteName": "LA Roof Services",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/modern-skyscrapers-japan-business-district_23-2148836784.jpg",
        "alt": "Professional roofer inspecting a home roof"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "LA Roof Services | Premium Roofing Solutions for Southern California",
    "description": "LA Roof Services provides expert roof repairs, inspections, and complete replacements for homes and businesses across Los Angeles. Protecting Homes. Elevating Properties. Building Trust.",
    "images": [
      "http://img.b2bpic.net/free-photo/modern-skyscrapers-japan-business-district_23-2148836784.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
