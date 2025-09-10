import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ErrorBoundary } from '@/components/ErrorBoundary';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ucenin - Chat para estudiantes UCN",
  description: "Plataforma de chat en tiempo real para estudiantes de la Universidad Católica del Norte",
  keywords: ["chat", "UCN", "estudiantes", "universidad", "comunicación"],
  authors: [{ name: "Ucenin Team" }],
  manifest: "/manifest.json",
  openGraph: {
    title: "Ucenin - Chat UCN",
    description: "Plataforma de chat para estudiantes UCN",
    type: "website",
    locale: "es_CL",
  },
  twitter: {
    card: "summary",
    title: "Ucenin - Chat UCN",
    description: "Plataforma de chat para estudiantes UCN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4f46e5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </body>
    </html>
  );
}
