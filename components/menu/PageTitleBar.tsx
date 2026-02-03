import React from "react";
import { Button } from "../ui/button";
import { Settings2 } from "lucide-react";

function PageTitleBar({
  title,
  productsCount,
}: {
  title: string;
  productsCount: number;
}) {
  return (
    <div className="flex justify-between items-center container py-4">
      <div className="flex gap-4 items-baseline ">
        <h1 className="lowercase first-letter:capitalize ">{title}</h1>
        <p className=" text-gray-500">32 products</p>
      </div>

      <Button className="font-bold" variant={"outline"}>
        Filter & Sort
        <Settings2 />
      </Button>
    </div>
  );
}

export default PageTitleBar;
