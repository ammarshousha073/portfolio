import type { Metadata, Viewport } from "next";
import { Alexandria, Gabarito, Onest } from "next/font/google";
import "./globals.css";

const display = Gabarito({ variable: "--f-display", subsets: ["latin"] });
const body = Onest({ variable: "--f-body", subsets: ["latin"] });
const arabic = Alexandria({ variable: "--f-arabic", subsets: ["arabic"] });

export const metadata: Metadata = {
  title: "Ammar Shousha, backend developer in Cairo",
  description: "Ammar Shousha builds APIs with Node.js, NestJS and MongoDB, then the React apps around them. See six projects, his stack and his CV.",
  openGraph: { title: "Ammar Shousha, backend developer in Cairo", description: "Six projects, one desk. Pick anything up.", type: "website" },
};
export const viewport: Viewport = { themeColor: "#a9d5f5" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${arabic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
