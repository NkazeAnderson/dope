import { ChevronDown } from "lucide-react";
import { Button } from "../ui/button";
import { NavLink } from "@/types";
import { PropsWithChildren } from "react";
import Link from "next/link";

export type NavButton = NavLink & {
  updateIsOpen: (value: string) => void;
  isOpen?: boolean;
  alwaysBold?: boolean;
  showDropDown?: boolean;
};

function StyledButton({
  label,
  isOpen,
  children,
  className,
  updateIsOpen,
}: NavButton & PropsWithChildren & { className?: string }) {
  return (
    <Button
      variant={"link"}
      className={`border-b-2 border-transparent rounded-none hover:no-underline ${className} hover:border-black`}
    >
      {label}
      {children}
    </Button>
  );
}

export function NavButton(props: NavButton) {
  const showDropDown = props.subLinks?.length;

  if (!showDropDown) {
    return (
      <Link href={props.link} onMouseEnter={() => props.updateIsOpen("")}>
        <StyledButton
          {...props}
          className={` ${props.isOpen && "border-black "} ${props.alwaysBold && "font-black"}`}
        />
      </Link>
    );
  }
  return (
    <div onMouseEnter={() => props.updateIsOpen(props.label)}>
      <StyledButton
        {...props}
        className={`font-black ${props.isOpen && "border-black"}`}
      >
        {showDropDown && (
          <ChevronDown style={{ rotate: props.isOpen ? "180deg" : "0deg" }} />
        )}
      </StyledButton>
    </div>
  );
}
