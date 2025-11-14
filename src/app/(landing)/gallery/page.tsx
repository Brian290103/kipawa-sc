// app/gallery/page.tsx
import React from "react";
import HeroSection from "@/components/HeroSection";
import { getMedia } from "@/actions/galleryActions";
import GalleryTabs from "./gallery-tabs";
import { getPageByPageName } from "@/actions/pageActions";
import { generateSEOMetadata } from "@/components/seo-metadata";

export async function generateMetadata() {
  const page = await getPageByPageName("gallery");

  return generateSEOMetadata({
    title: page!!.title,
    description: page!!.description,
    image: page!!.featuredImageUrl,
  });
}

export default async function GalleryPage() {
  const { media: images, nextCursor: imagesCursor } = await getMedia({
    resourceType: "image",
    folder: "kipawa-sc",
  });
  // console.log({ images });
  const { media: videos, nextCursor: videosCursor } = await getMedia({
    resourceType: "video",
    folder: "kipawa-sc",
    maxResults: 10,
  });
  // console.log({ videos });
  const heroData = await getPageByPageName("gallery");

  return (
    <div>
      <HeroSection
        imageUrl={heroData!!.featuredImageUrl}
        title={heroData!!.title}
        description={heroData!!.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gallery", href: "/gallery" },
        ]}
      />

      <GalleryTabs
        initialImages={images}
        imagesCursor={imagesCursor}
        initialVideos={videos}
        videosCursor={videosCursor}
      />
    </div>
  );
}
