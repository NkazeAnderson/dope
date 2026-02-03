"use client";
import { IgFeed } from "@/types";
import React, { useState } from "react";
import MediaBackground from "./MediaBackground";
import { ShoppingBag } from "lucide-react";
import { Button } from "./ui/button";

const feeds: IgFeed[] = Array(19).fill({
  image: "/product1.avif",
  shopCount: 1,
} satisfies IgFeed);
function InstagramFeed() {
  const [itemsToShow, setItemsToShow] = useState(8);
  function showMore() {
    const remainders = feeds.length - itemsToShow;
    if (remainders > 8) {
      setItemsToShow(itemsToShow + 8);
    } else {
      setItemsToShow(feeds.length);
    }
  }

  return (
    <>
      <div className="grid grid-cols-4 gap-1">
        {feeds.slice(0, itemsToShow).map((item, index) => {
          return (
            <div key={index} className=" relative aspect-square">
              <MediaBackground
                url={item.image}
                type="image"
                className=" justify-end p-4"
              >
                <div className="flex items-center gap-0.5 text-sm p-1 rounded-sm bg-gray-50 self-start">
                  <ShoppingBag className=" size-4" />
                  <p className=" font-bold">1</p>
                </div>
              </MediaBackground>
            </div>
          );
        })}
      </div>
      <Button variant={"outline"} onClick={showMore}>
        Load more dopesnow moments
      </Button>
    </>
  );
}

export default InstagramFeed;
