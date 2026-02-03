import { Product } from "@/types";
import React from "react";
import MediaBackground from "./MediaBackground";
import { Button } from "./ui/button";
import { Heart } from "lucide-react";

function ProductCard(props: Product) {
  return (
    <div className="">
      <div className="aspect-305/356 w-[23vw]">
        <MediaBackground
          className=" justify-between p-2"
          type={props.video ? "video" : "image"}
          url={props.video ?? props.images[0]}
        >
          <div className="flex justify-end">
            <Button variant={"link"}>
              <Heart />
            </Button>
          </div>
          {props.sellingPrice && (
            <div>
              <p className=" inline-block px-2 py-0 font-semibold text-sm rounded-md bg-white">
                Sale
              </p>
            </div>
          )}
        </MediaBackground>
      </div>
      <div>
        <p className=" text-black">{props.name}</p>
        <p className={"text-gray-700"}>{props.color}</p>
        <div className="flex gap-4">
          <p
            className={`font-semibold ${!props.sellingPrice ? "text-black" : "text-orange-700"}`}
          >
            ${props.price}
          </p>
          {props.sellingPrice && (
            <p className="font-semibold text-gray-500">
              {
                //@ts-ignore
                <strike>${props.sellingPrice}</strike>
              }
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
