import type { Metadata } from "next";
import { Schibsted_Grotesk , Martian_Mono} from "next/font/google";
import "./globals.css";
import LightRays from "@/components/LightRays";
import Navbar from "@/components/navbar";
import { Providers } from "./providers";
import PostHogPageView from "./posthog-pageview";
const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

const martianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dev Event",
  description: "The Hub for Every Dev Event",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${schibstedGrotesk.variable} ${martianMono.variable} min-h-screen antialiased`}
      >
        <Providers>
          <PostHogPageView />
          <Navbar />
          <div className="absolute inset-0 top-0 z-[-1] min-h-screen overflow-y-auto">
              <LightRays
                raysOrigin="top-center"
                raysColor="#5dfeca"
                raysSpeed={0.5}
                lightSpread={0.8}
                rayLength={1.4}
                followMouse={true}
                mouseInfluence={0.2}
                noiseAmount={0.0}
                distortion={0.01}
                className="custom-rays"
              />
          </div>
          <main>
              {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
