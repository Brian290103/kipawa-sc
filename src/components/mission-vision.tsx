"use client";
import {
  Reel,
  ReelContent,
  ReelControls,
  ReelItem,
  ReelMuteButton,
  ReelNavigation,
  ReelNextButton,
  ReelPlayButton,
  ReelPreviousButton,
  ReelProgress,
  ReelVideo,
} from "@/components/kibo-ui/reel";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { MissionAndVisionSectionType } from "@/lib/types";
const reels: ReelItem[] = [
  {
    id: 1,
    type: "video",
    src: "https://res.cloudinary.com/dk57kqnuv/video/upload/v1761808903/Kipawa_Soccer_Academy_kipawa.soccer.academy_ynmqiz.mp4",
    duration: 67,
    title: "Kipawa Soccer Academy",
    description: "Kipawa Soccer Academy",
  },
  {
    id: 2,
    type: "video",
    src: "https://res.cloudinary.com/dk57kqnuv/video/upload/v1761808937/Kipawa_Soccer_Academy_kipawa.soccer.academy__5_wqwefw.mp4",
    duration: 70,
    title: "Kipawa Soccer Academy",
    description: "Kipawa Soccer Academy",
  },
  {
    id: 3,
    type: "video",
    src: "https://res.cloudinary.com/dk57kqnuv/video/upload/v1761832663/oQ9qjRJ51fEIIQWKCAReGC2er3YgMLgGAZSC4E_sujxp2.mp4",
    duration: 20,
    title: "Kipawa Soccer Academy",
    description: "Kipawa Soccer Academy",
  },
];
const MissionVision = ({ data }: { data: MissionAndVisionSectionType }) => {
  const list = [
    {
      title: "Our Mission",
      icon: "/icons/mission.png", //  Make sure these paths are correct
      caption: data.mission,
    },
    {
      title: "Our Vision",
      icon: "/icons/vision.png", // Make sure these paths are correct
      caption: data.vision,
    },
  ];
  return (
    <section
      className={cn(
        "w-full  py-12 px-4 sm:px-6 lg:px-8", // Added padding
        "bg-neutral-50", // Light background
      )}
    >
      <div className="text-center mb-8 flex-col gap-3 flex">
        {/*<div className="flex ">*/}
        {/*  <HeadLine title={"Mission and Vision"} />*/}
        {/*</div>*/}
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
          Our Mission & Vision
        </h2>
        <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
          A clear roadmap for our goals and aspirations.
        </p>
      </div>
      <div
        className={cn(
          "grid grid-cols-1 max-w-4xl mx-auto md:grid-cols-2 lg:grid-cols-3 gap-5", // Grid layout for items
          "space-y-8 md:space-y-0",
        )}
      >
        <Reel data={reels}>
          <ReelProgress />
          <ReelContent>
            {(reel) => (
              <ReelItem key={reel.id}>
                <ReelVideo src={reel.src} />
              </ReelItem>
            )}
          </ReelContent>
          <ReelNavigation />
          <ReelControls>
            <ReelPreviousButton />
            <div className="flex gap-2">
              <ReelPlayButton />
              <ReelMuteButton />
            </div>
            <ReelNextButton />
          </ReelControls>
        </Reel>
        <ul
          className={cn(
            "grid grid-cols-1 max-w-4xl  gap-5 lg:col-span-2", // Grid layout for items
            "space-y-8 md:space-y-0",
          )}
        >
          {list.map((item, index) => (
            <li
              key={Math.random().toString(36).substr(2, 9)}
              className={cn(
                "flex flex-col items-start gap-6", // Flex layout for icon and text
                "bg-white rounded-xl p-6", // White background, rounded corners, padding
              )}
            >
              <div className="flex-shrink-0">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={56} //  Set appropriate dimensions
                  height={56}
                  className="rounded-md"
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.caption}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default MissionVision;
