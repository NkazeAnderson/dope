"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { Pause, PlayIcon } from "lucide-react";

const VideoBackgound = ({
  url,
  className,
  loop,
}: {
  url: string;
  className?: string;
  loop?: boolean;
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoPlayerRef = useRef<HTMLVideoElement | null>(null);

  function togglePlayer() {
    if (!videoPlayerRef.current) return;
    isPlaying ? videoPlayerRef.current.pause() : videoPlayerRef.current.play();
  }

  useEffect(() => {
    const video = videoPlayerRef.current;
    if (!video) return;
    setIsPlaying(!video.paused && !video.ended);

    const onPlay = () => setIsPlaying(true);
    const onPlaying = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => setIsPlaying(false);

    video.addEventListener("play", onPlay);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", onPause);
    video.addEventListener("ended", onEnded);

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("ended", onEnded);
    };
  }, [videoPlayerRef]);

  return (
    <>
      <video
        className="w-full h-full object-cover absolute "
        preload="auto"
        autoPlay
        loop={loop}
        ref={videoPlayerRef}
      >
        <source src={url} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <Button
        className={` bg-black/60 absolute z-10 ${className}`}
        onClick={togglePlayer}
      >
        {!isPlaying ? (
          <PlayIcon className=" fill-white" />
        ) : (
          <Pause className=" fill-white" />
        )}
      </Button>
    </>
  );
};

export default VideoBackgound;
