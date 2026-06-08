import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Bus Buddy — App Demo",
  description: "Interactive demo of the Bus Buddy parent and driver apps.",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${jakarta.variable} min-h-screen bg-[#1a1a2e]`} style={{ fontFamily: "var(--font-jakarta), system-ui, sans-serif" }}>
      {children}
    </div>
  );
}
