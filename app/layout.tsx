import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Airbnb UI Clone",
    template: "%s · Airbnb UI Clone",
  },
  description:
    "Clon de la interfaz de Airbnb construido con Next.js, TypeScript y Tailwind CSS.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body className="bg-white text-ink antialiased">{children}</body>
    </html>
  );
}
