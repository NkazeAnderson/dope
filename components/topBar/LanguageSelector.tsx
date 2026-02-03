"use client";

import React from "react";
import { Button } from "../ui/button";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { StaticImport } from "next/dist/shared/lib/get-img-props";

import usaImage from "@/assets/icons8-usa-flag-48.png";
import { LanguageWithImage } from "@/constants";

function LanguageSelector({
  text,
  imageSrc,
  long = false,
  className,
}: LanguageWithImage & { long?: boolean; className?: string }) {
  return (
    <>
      <Button
        className={` text-white hover:no-underline hover:cursor-pointer ${className}`}
        size={"xs"}
        variant={"link"}
      >
        <Image width={24} height={24} src={imageSrc} alt="icon" />
        {!long ? text.short : text.long}
        <ChevronDown className={` text-white ${className} `} />
      </Button>
    </>
  );
}

export default LanguageSelector;
