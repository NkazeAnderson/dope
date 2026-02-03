import React from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

import LanguageSelector from "./LanguageSelector";
import { languageOptions } from "@/constants";

function TopBar() {
  return (
    <div className=" flex items-center justify-between bg-black text-white container text-xs py-1 px-10">
      <div></div>
      <p>
        <b>Free shipping.</b> <b>Free returns.</b> All the time on all orders.{" "}
        <Link href={""} className=" underline font-bold">
          Shop now
        </Link>
      </p>
      <div className="flex gap-10 items-center">
        <Link href={""} className=" underline font-bold">
          My orders
        </Link>
        <LanguageSelector {...languageOptions[0]} />
      </div>
    </div>
  );
}

export default TopBar;
