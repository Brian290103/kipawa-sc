// app/gallery/gallery-tabs.tsx
"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ImagesGrid from "./images-grid";
import VideosGrid from "./videos-grid";

type CloudinaryImage = {
  asset_id: string;
  secure_url: string;
  width: number;
  height: number;
  display_name?: string;
};

type CloudinaryVideo = {
  asset_id: string;
  secure_url: string;
  width: number;
  height: number;
  display_name?: string;
};

interface GalleryTabsProps {
  initialImages: CloudinaryImage[];
  imagesCursor: string | null;
  initialVideos: CloudinaryVideo[];
  videosCursor: string | null;
}

export default function GalleryTabs({
  initialImages,
  imagesCursor,
  initialVideos,
  videosCursor,
}: GalleryTabsProps) {
  console.log({ initialImages });
  console.log({ initialVideos });
  return (
    <div className="container mx-auto px-4 py-8">
      <Tabs defaultValue="images">
        <div className="w-full flex items-center justify-center">
          <TabsList className="grid w-1/4 grid-cols-2">
            <TabsTrigger value="images">Images</TabsTrigger>
            <TabsTrigger value="videos">Videos</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="images">
          <ImagesGrid
            initialImages={initialImages}
            initialCursor={imagesCursor}
          />
        </TabsContent>
        <TabsContent value="videos">
          <VideosGrid
            initialVideos={initialVideos}
            initialCursor={videosCursor}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
