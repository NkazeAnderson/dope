import React, { useState } from "react";
import { NavButton } from "./NavButton";

function HorizontalSubMenuBar({ subMenuList }: { subMenuList?: NavButton[] }) {
  if (!subMenuList?.length) {
    return null;
  }

  return (
    <div className=" flex items-center container gap-2 border-b">
      {[
        {
          label: "All",
          updateIsOpen: (value) => {},
          link: "./",
        } satisfies NavButton,
        ...subMenuList,
      ].map((item) => (
        <NavButton {...item} alwaysBold={false} showDropDown={false} />
      ))}
    </div>
  );
}

export default HorizontalSubMenuBar;
