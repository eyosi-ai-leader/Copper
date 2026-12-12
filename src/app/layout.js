import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileBar from "@/components/layout/MobileBar";
import AgeGate from "@/components/features/AgeGate";
import { siteUrl } from "@/lib/seo";
// ...and inside the metadata object, add:
//   metadataBase: new URL(siteUrl),

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

export const metadata = {
  title: { default: `${site.name} | Cocktail bar & brewery`, template: `%s | ${site.name}` },
  description: site.description,
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-bg font-sans text-ink antialiased">
        <CartProvider>
          <AgeGate />
          <Header />
          <main>{children}</main>
          <Footer />
          <MobileBar />
        </CartProvider>
      </body>
    </html>
  );
}