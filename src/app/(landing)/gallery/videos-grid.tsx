// app/gallery/videos-grid.tsx
"use client";

import React, { useState, useTransition } from "react";
import { getMedia } from "@/actions/galleryActions";
import {
  VideoPlayer,
  VideoPlayerContent,
  VideoPlayerControlBar,
  VideoPlayerMuteButton,
  VideoPlayerPlayButton,
  VideoPlayerSeekBackwardButton,
  VideoPlayerSeekForwardButton,
  VideoPlayerTimeDisplay,
  VideoPlayerTimeRange,
  VideoPlayerVolumeRange,
} from "@/components/kibo-ui/video-player";

type CloudinaryVideo = {
  asset_id: string;
  secure_url: string;
  width: number;
  height: number;
  display_name?: string;
};

export default function VideosGrid({
  initialVideos,
  initialCursor,
}: {
  initialVideos: CloudinaryVideo[];
  initialCursor: string | null;
}) {
  const [videos, setVideos] = useState<CloudinaryVideo[]>(initialVideos);
  const [cursor, setCursor] = useState<string | null>(initialCursor);
  const [isPending, startTransition] = useTransition();

  const loadMore = () => {
    startTransition(async () => {
      if (!cursor) return;
      const result = await getMedia({
        resourceType: "video",
        folder: "kipawa-sc", // Or a more specific folder for videos
        nextCursor: cursor,
        maxResults: 10,
      });

      console.log({ result });
      setVideos((prev) => [...prev, ...result.media]);
      setCursor(result.nextCursor);
    });
  };

  return (
    <div className="p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-5 gap-4">
        {videos.map((video) => (
          <div key={video.asset_id} className="">
            <VideoPlayer className="w-full h-auto overflow-hidden rounded-lg border shadow-lg ">
              <VideoPlayerContent
                crossOrigin=""
                // muted // Optionally keep muted
                preload="auto"
                slot="media"
                loop
                muted
                autoPlay
                src={video.secure_url}
              />
              <VideoPlayerControlBar>
                <VideoPlayerPlayButton />
                <VideoPlayerSeekBackwardButton />
                <VideoPlayerSeekForwardButton />
                <VideoPlayerTimeRange />
                <VideoPlayerTimeDisplay showDuration />
                <VideoPlayerMuteButton />
                <VideoPlayerVolumeRange />
              </VideoPlayerControlBar>
            </VideoPlayer>
          </div>
        ))}
      </div>

      {cursor && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={loadMore}
            disabled={isPending}
            className="px-6 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
          >
            {isPending ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </div>
  );
}
