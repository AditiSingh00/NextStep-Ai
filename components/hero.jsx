"use client";

import React, { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const HeroSection = () => {

  return (
    <section className="w-full pt-36 md:pt-48 pb-10 mb-32">
      <div className="space-y-6 text-center">
        <div className="space-y-6 mx-auto">
          <h1 className="text-5xl font-bold md:text-6xl lg:text-7xl xl:text-8xl">
              NextStep AI
          </h1>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">
            Smart tools for resume building, interview prep, and career growth.
          </p>
        </div>
        <div className="flex justify-center space-x-4">
          <Link href="/dashboard">
            <Button size="lg" className="px-8">
              Get Started
            </Button>
          </Link>
          <Link href="https://www.youtube.com/">
            <Button size="lg" variant="outline" className="px-8">
              Watch Demo
            </Button>
          </Link>
          
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
