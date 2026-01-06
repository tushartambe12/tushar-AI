"use client";

import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { WorkspaceDemo } from "@/components/sections/WorkspaceDemo";
import { Expertise } from "@/components/sections/Expertise";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { Footer } from "@/components/sections/Footer";
import { EntranceTransition } from "@/components/sections/EntranceTransition";
import { CustomCursor } from "@/components/ui/CustomCursor";

export default function Home() {
  return (
    <main className="min-h-screen">
      <CustomCursor />
      <EntranceTransition>
        <Navbar />
        <Hero />
        <Features />
        <WorkspaceDemo />
        <Expertise />
        <Testimonials />
        <Pricing />
        <Footer />
      </EntranceTransition>
    </main>
  );
}
