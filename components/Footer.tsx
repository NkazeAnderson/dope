import { Star } from "lucide-react";
import React from "react";
import { Button } from "./ui/button";
import Link from "next/link";
import LanguageSelector from "./topBar/LanguageSelector";
import { languageOptions } from "@/constants";
import Image from "next/image";
import Facebook from "./icons/Facebook";
import Instagram from "./icons/Instagram";
import Pinterest from "./icons/Pinterest";

type LinkT = { title: string; link: string };
type FooterLinkProps = {
  heading: string;
  links: [LinkT, ...LinkT[]];
};

const links: FooterLinkProps[] = [
  {
    heading: "Customer Service",
    links: [
      { title: "Contact us", link: "/" },
      { title: "FAQ", link: "/" },
      { title: "My orders", link: "/" },
      { title: "Returns", link: "/" },
    ],
  },
];

function Footer() {
  return (
    <footer className="container  border-gray-300 border-t">
      <div className="grid grid-cols-4 py-10">
        <div className=" col-span-2 p-10">
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="flex gap-1">
              {Array(5)
                .fill("")
                .map((_, i) => (
                  <Star key={i} className=" fill-black" edgeMode={0} />
                ))}
            </div>
            <p className="px-16 text-xl text-center">
              Passes all the tests. Only thing I'd recommend changing is the
              velcro pocket on the sleeve to a zippered pocket.
            </p>
            <Button
              className=" font-semibold border-black rounded-none"
              variant={"outline"}
            >
              More Reviews
            </Button>
          </div>
        </div>
        <div className="space-y-4">
          <FooterLinks {...links[0]} />
          <FooterLinks {...links[0]} />
        </div>
        <div>
          <FooterLinks {...links[0]} />
        </div>
      </div>
      <div className="flex items-center justify-between py-4 border-y px-[10%]">
        <div className="flex items-center gap-2">
          <Link href={"/"}>
            <Facebook />
          </Link>
          <Link href={"/"}>
            <Instagram />
          </Link>
          <Link href={"/"}>
            <Pinterest />
          </Link>
          <Button variant={"link"}></Button>
        </div>
        <LanguageSelector
          {...languageOptions[0]}
          className=" text-black "
          long
        />
        <div className="flex items-center gap-2 ">
          <Image
            src={"/amex.svg"}
            width={32}
            height={32}
            alt="Payment options"
          />
          <Image src={"/mc.svg"} width={32} height={32} alt="Payment options" />
          <Image
            src={"/paypal.svg"}
            width={32}
            height={32}
            alt="Payment options"
          />
          <Image
            src={"/visa.svg"}
            width={32}
            height={32}
            alt="Payment options"
          />
        </div>
      </div>
      <p className=" text-center text-xs py-4">
        © 2026 RDSTR Inc. All rights reserved
      </p>
    </footer>
  );
}

function FooterLinks(props: FooterLinkProps) {
  return (
    <div className=" space-y-3">
      <h3>{props.heading}</h3>
      {props.links.map((item) => (
        <p key={item.title}>
          <Link href={item.link}>{item.title}</Link>
        </p>
      ))}
    </div>
  );
}

export default Footer;
