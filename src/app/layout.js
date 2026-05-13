import ReactToastContainer from "@/components/ReactToastContainer";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
});



export const metadata = {
  title: "Bongo Pathik",
  description: "A Next.js application for Bongo Pathik",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${outfit.className} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <main className="flex-1">{children}</main>
        <ReactToastContainer />
      </body>
    </html>
  );
}
