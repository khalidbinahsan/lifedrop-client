import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import Providers from "./providers";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Lifedrop — Blood donation network for Bangladesh",
    template: "%s · Lifedrop",
  },
  description:
    "Lifedrop connects blood donors with patients across all 64 districts of Bangladesh. Find donors, post requests, and support the community fund.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="lifedrop" className={`${instrumentSans.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
