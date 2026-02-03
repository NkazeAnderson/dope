import { Review } from "@/types";
import { CheckCircle2, ChevronRight, Star } from "lucide-react";
import Image from "next/image";
import React from "react";

function ReviewCard(props: Review) {
  return (
    <div className="w-full flex flex-col justify-between rounded-md gap-4 bg-gray-200 h-full p-8 text-sm">
      <div className=" space-y-2">
        <div className="flex gap-1 items-center">
          {Array(5)
            .fill("")
            .map((_, index) => (
              <Star
                key={props.id + "star" + index}
                size={15}
                className={`${index < props.rating ? "fill-black" : "stroke-gray-300"}`}
              />
            ))}
        </div>
        <p className=" text-ellipsis line-clamp-3 ">{props.text}</p>
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-1">
          <p className=" font-semibold ">{props.user.name}</p>
          <CheckCircle2 />
          <p>Verified buyer</p>
        </div>
        {props.product && (
          <div className=" flex items-center gap-2 rounded-md p-2 bg-gray-50 w-full justify-between">
            <div className="flex items-center gap-2">
              <Image
                src={props.product.images[0]}
                width={50}
                height={50}
                alt="Product image"
              />
              <p className=" line-clamp-1 font-light">{props.product.name}</p>
            </div>
            <div className="justify-self-end">
              <ChevronRight size={16} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ReviewCard;
