"use client";

import {
  Stories,
  StoriesContent,
  Story,
  StoryAuthor,
  StoryAuthorImage,
  StoryAuthorName,
  StoryOverlay,
  StoryVideo,
} from "@/components/kibo-ui/stories";
import React from "react";
const stories = [
  {
    id: 1,
    author: "Kipawa Soccer Academy",
    avatar: "/logo.jpg",
    fallback: "KSA",
    video:
      "https://res.cloudinary.com/dk57kqnuv/video/upload/v1761832714/o4QVbjeRQEeTfAGvq6IA3LIFC4GrStgQUe4Xlk_ji6wu4.mp4",
  },
  {
    id: 2,
    author: "Kipawa Soccer Academy",
    avatar: "/logo.jpg",
    fallback: "KSA",
    video:
      "https://res.cloudinary.com/dk57kqnuv/video/upload/v1761832710/oYOnjwg5eAgqfTnBAGjR3pCkdICSLIMIB3eRl7_isr0ki.mp4",
  },
  {
    id: 3,
    author: "Kipawa Soccer Academy",
    avatar: "/logo.jpg",
    fallback: "KSA",
    video:
      "https://res.cloudinary.com/dk57kqnuv/video/upload/v1761832689/okjpsKQ9fAQEhiXggDRoNeBANEBJFEBlUJSIPj_kfpbry.mp4",
  },
  {
    id: 4,
    author: "Kipawa Soccer Academy",
    avatar: "/logo.jpg",
    fallback: "KSA",
    video:
      "https://res.cloudinary.com/dk57kqnuv/video/upload/v1761832672/oMX5kOgEQIBpUFDCCFRIqGYC1IBeSThegApLfj_gacrxt.mp4",
  },
  {
    id: 5,
    author: "Kipawa Soccer Academy",
    avatar: "/logo.jpg",
    fallback: "KSA",
    video:
      "https://res.cloudinary.com/dk57kqnuv/video/upload/v1761832663/oQ9qjRJ51fEIIQWKCAReGC2er3YgMLgGAZSC4E_sujxp2.mp4",
  },
  {
    id: 6,
    author: "Kipawa Soccer Academy",
    avatar: "/logo.jpg",
    fallback: "KSA",
    video:
      "https://res.cloudinary.com/dk57kqnuv/video/upload/v1761832659/oomIT1gIRfCxvZHUCJLIgKG7I1AjfmKQgBedSA_co7y7s.mp4",
  },
  {
    id: 7,
    author: "Kipawa Soccer Academy",
    avatar: "/logo.jpg",
    fallback: "KSA",
    video:
      "https://res.cloudinary.com/dk57kqnuv/video/upload/v1761808901/Kipawa_Soccer_Academy_kipawa.soccer.academy__8_p3o5lk.mp4",
  },
  {
    id: 8,
    author: "Kipawa Soccer Academy",
    avatar: "/logo.jpg",
    fallback: "KSA",
    video:
      "https://res.cloudinary.com/dk57kqnuv/video/upload/v1761808933/Kipawa_Soccer_Academy_kipawa.soccer.academy__7_c1lni6.mp4",
  },
];

const KipawaStories = () => (
  <div className="mt-10">
    <Stories opts={{ loop: true }}>
      <StoriesContent>
        {stories.map((story) => (
          <Story
            className="aspect-[7/12]   md:aspect-[3/4] basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5   "
            key={Math.random().toString()}
          >
            <StoryVideo autoPlay={true} src={story.video} />
            <StoryOverlay />
            <StoryAuthor>
              <StoryAuthorImage
                fallback={story.fallback}
                name={story.author}
                src={story.avatar}
              />
              <StoryAuthorName>{story.author}</StoryAuthorName>
            </StoryAuthor>
          </Story>
        ))}
      </StoriesContent>
    </Stories>
  </div>
);

export default KipawaStories;
