"use client";
import { cn } from "@/lib/utils";
import React from "react";

export default function SportFM() {
  return (
    <section className={cn("w-full py-12 px-4 sm:px-6 lg:px-8")}>
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
          Kempes on Sporty FM
        </h2>
        <p className="mt-2 text-gray-600 max-w-3xl mx-auto">
          Insights into Kipawa SC’s Vision & the Future of Football
        </p>
      </div>

      <div className="pt-5">
        <iframe
          width="100%"
          className="aspect-video"
          src="https://www.youtube.com/embed/2HjKnYkPalE?si=BR2kuzFyPDzt8-gY"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>
    </section>
  );
}
