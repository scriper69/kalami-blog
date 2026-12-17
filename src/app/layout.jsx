import { Noto_Sans_Georgian, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const notoGeorgian = Noto_Sans_Georgian({
  variable: "--font-georgian",
  subsets: ["georgian", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "კალამი.ბლოგი — პერსონალური ბლოგი და სტატიები",
    template: "%s | კალამი.ბლოგი",
  },
  description:
    "თანამედროვე ქართული პერსონალური ბლოგი სტატიების შექმნის, რედაქტირებისა და კითხვის სრული ფუნქციონალით.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ka"
      className={`${notoGeorgian.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[var(--background)] text-[var(--foreground)]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
