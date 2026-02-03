import Image from "next/image";
import React, { PropsWithChildren } from "react";
import VideoBackgound from "./VideoBackgound";

function MediaBackground(
  props: {
    type: "image" | "video";
    url: string;
    className?: string;
    playButtonClassName?: string;
    loop?: boolean;
  } & PropsWithChildren,
) {
  return (
    <div className={`relative  w-full h-full`}>
      {props.type === "video" ? (
        <VideoBackgound
          url={props.url}
          loop={props.loop}
          className={props.playButtonClassName}
        />
      ) : (
        <Image
          className="absolute w-full h-full object-cover"
          src={props.url}
          fill
          alt="item image"
        />
      )}
      <div
        className={`absolute w-full h-full flex flex-col ${props.className}`}
      >
        {props.children}
      </div>
    </div>
  );
}

export default MediaBackground;
