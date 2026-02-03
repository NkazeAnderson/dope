"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import {
  ChevronDown,
  Heart,
  Minus,
  Plus,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "../ui/input-group";
import { useForm } from "react-hook-form";
import PageTitleBar from "./PageTitleBar";
import HorizontalSubMenuBar from "./HorizontalSubMenuBar";
import { NavButton } from "./NavButton";
import { navLinks } from "@/constants";
import TopBar from "../topBar/TopBar";

function NavBar() {
  const [openNavButton, setOpenNavButton] = useState<string>();
  const navBarRef = useRef<HTMLDivElement | null>(null);
  const { watch, register, setValue } = useForm<{ searchTerm: string }>();
  const searchTerm = watch("searchTerm");
  const sideBarSublinks =
    navLinks.find((item) => item.label === openNavButton)?.subLinks ?? [];
  function onCloseSearch() {
    setValue("searchTerm", "");
  }
  return (
    <>
      <div
        className="sticky bg-white w-full top-0 z-50"
        onMouseLeave={() => setOpenNavButton(undefined)}
        ref={navBarRef}
      >
        <TopBar />
        <nav className=" flex items-center justify-between font-bold! container py-4">
          <Logo />

          <div className="flex gap-4">
            {navLinks.map((item) => (
              <NavButton
                key={item.label}
                {...item}
                updateIsOpen={setOpenNavButton}
                isOpen={openNavButton === item.label}
                showDropDown={!!item.subLinks?.length}
                alwaysBold={true}
              />
            ))}
          </div>
          <div className="flex gap-1 items-center">
            <InputGroup className="w-[20vw] focus:border-black focus:outline-0">
              <InputGroupInput
                placeholder="Search 1000 + products"
                {...register("searchTerm")}
                value={searchTerm}
              />
              <InputGroupAddon>
                <Search />
              </InputGroupAddon>
              {searchTerm && (
                <InputGroupButton onClick={onCloseSearch}>
                  <X />
                </InputGroupButton>
              )}
            </InputGroup>
            <Button variant={"link"}>
              <Heart />
            </Button>
            <Button variant={"link"}>
              <ShoppingCart />
            </Button>
          </div>
        </nav>
        {openNavButton && (
          <div
            className=" absolute w-full top-full bg-white border-t border-gray-300"
            onMouseLeave={() => setOpenNavButton(undefined)}
          >
            <div
              style={{
                height: `calc(99vh - ${navBarRef.current?.offsetHeight ?? 0}px)`,
              }}
              className=" container grid grid-cols-4 gap-10"
            >
              {Array(4)
                .fill("")
                .map((_, index) => (
                  <div
                    key={"floatingMenu" + index}
                    className={`col-span-1 ${index === 0 && "pr-8 border-r border-gray-300"} h-full overflow-y-auto`}
                  >
                    {sideBarSublinks
                      .filter((item) =>
                        index === 0
                          ? !item.positionInSubMenu
                          : item.positionInSubMenu === index,
                      )
                      .map((item) => (
                        <NavSideBarItem key={item.label} {...item} />
                      ))}
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export function Logo() {
  return (
    <Link href="/">
      <Image src={"/logo.svg"} width={60} height={20} alt="Logo" />
    </Link>
  );
}

export type NavSideBarItem = Pick<NavButton, "label" | "link"> & {
  imageSrc?: string;
  subLinks?: NavSideBarItem[];
};

export function NavSideBarItem({
  label,
  subLinks,
  link,
  imageSrc,
}: NavSideBarItem & {}) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  return (
    <div>
      <div
        className="capitalize my-4 justify-between flex items-center hover:cursor-pointer "
        onClick={() => {
          router.push(link);
          setIsOpen(false);
        }}
      >
        <div className="flex gap-3 items-center">
          {imageSrc && (
            <Image
              className=" rounded-full object-fill aspect-square"
              src={imageSrc}
              alt="Item image"
              width={38}
              height={38}
            />
          )}
          {label}
        </div>
        {subLinks && subLinks.length > 0 && (
          <>
            {!isOpen ? (
              <Plus
                size={18}
                className="text-gray-500"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen((prev) => !prev);
                }}
              />
            ) : (
              <Minus
                size={18}
                className="text-gray-500"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen((prev) => !prev);
                }}
              />
            )}
          </>
        )}
      </div>
      {isOpen && subLinks && subLinks.length > 0 && (
        <div className="pl-2">
          {subLinks.map((item) => (
            <NavSideBarItem
              key={item.label}
              label={item.label}
              subLinks={item.subLinks}
              link={item.link}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default NavBar;
