import type { Metadata } from "next";
import "./globals.css";
import { weddingConfig } from "./config";

export const metadata: Metadata = {
  title: weddingConfig.title,
  description: `${weddingConfig.brideName} & ${weddingConfig.groomName} invite you to celebrate their wedding ceremony on ${weddingConfig.displayDateText}.`,
  openGraph: {
    title: weddingConfig.title,
    description: `Save the date for ${weddingConfig.brideName} & ${weddingConfig.groomName} - ${weddingConfig.displayDateText}`,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased selection:bg-gold selection:text-blue-deep">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Parisienne&family=Allura&family=Alex+Brush&family=Tangerine:wght@700&family=Great+Vibes&family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=Lato:ital,wght@0,300;0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-burgundy-950 text-ivory-100 antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
