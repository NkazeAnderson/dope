import { StaticImport } from "next/dist/shared/lib/get-img-props";
import usaImage from "@/assets/icons8-usa-flag-48.png";
import { NavLink, Product, Review, User } from "./types";

export const languages = ["US", "UK", "FR", "DE"] as const;

export type LanguageWithImage = {
  text: { short: (typeof languages)[number]; long: string };
  imageSrc: string | StaticImport;
};

export const languageOptions: LanguageWithImage[] = [
  {
    text: { short: "US", long: "English (US)" },
    imageSrc: usaImage,
  },
];

export const navLinks: NavLink[] = [
  {
    label: "Best Seller",
    link: "/best-seller",
  },
  //Men
  {
    label: "Men",
    link: "/men",
    subLinks: [
      {
        label: "Clothings",
        link: "/men/clothings",
        subLinks: [
          {
            label: "Snowboard clothings",
            link: "/men/clothings/snowboard",
          },
          {
            label: "Outdoor clothings",
            link: "/men/clothings/outdoor",
          },
          {
            label: "Ski clothings",
            link: "/men/clothings/ski",
          },
        ],
      },
      {
        label: "Outfits",
        link: "/men/outfits",
        subLinks: [
          {
            label: "Ski outfits",
            link: "/men/outfits/ski",
          },
          {
            label: "Snowboard outfits",
            link: "/men/outfits/snowboard",
          },
        ],
      },
      {
        label: "New arrivals",
        link: "/",
      },
      {
        label: "Sale",
        link: "/",
      },
      {
        label: "Renewed",
        link: "/",
      },
      {
        label: "Jackets",
        link: "/",
        positionInSubMenu: 1,
        imageSrc: "/product1.avif",
        subLinks: [
          {
            label: "Snowboard Jackets",
            link: "/",
          },
          {
            label: "Ski Jackets",
            link: "/",
          },
          {
            label: "Outdoor Jackets",
            link: "/",
          },
        ],
      },
      {
        label: "Pants",
        link: "/",
        positionInSubMenu: 1,
        imageSrc: "/product2.avif",
        subLinks: [
          {
            label: "Snowboard Pants",
            link: "/",
          },
          {
            label: "Ski Pants",
            link: "/",
          },
          {
            label: "Outdoor Pants",
            link: "/",
          },
        ],
      },
      {
        label: "Ski goggles",
        link: "/",
        positionInSubMenu: 2,
        imageSrc: "/product2.avif",
      },
      {
        label: "Fleece",
        link: "/",
        positionInSubMenu: 2,
        imageSrc: "/product2.avif",
      },
      {
        label: "Base Layers",
        link: "/",
        positionInSubMenu: 2,
        imageSrc: "/product2.avif",
      },
      {
        label: "Hoodies",
        link: "/",
        positionInSubMenu: 2,
        imageSrc: "/product2.avif",
      },
      {
        label: "Beanies",
        link: "/",
        positionInSubMenu: 2,
        imageSrc: "/product2.avif",
      },
      {
        label: "Snowboard gloves",
        link: "/",
        positionInSubMenu: 2,
        imageSrc: "/product2.avif",
      },
      {
        label: "Ski Hemlemt",
        link: "/",
        positionInSubMenu: 3,
        imageSrc: "/product2.avif",
      },
      {
        label: "Facemasks",
        link: "/",
        positionInSubMenu: 3,
        imageSrc: "/product2.avif",
      },
      {
        label: "Ski socks",
        link: "/",
        positionInSubMenu: 3,
        imageSrc: "/product2.avif",
      },
    ],
  },
  //Women
  {
    label: "Women",
    link: "/women",
    subLinks: [
      {
        label: "Clothings",
        link: "/women/clothings",
        subLinks: [
          {
            label: "Snowboard clothings",
            link: "/women/clothings/snowboard",
          },
          {
            label: "Outdoor clothings",
            link: "/women/clothings/outdoor",
          },
          {
            label: "Ski clothings",
            link: "/women/clothings/ski",
          },
        ],
      },
      {
        label: "Outfits",
        link: "/women/outfits",
        subLinks: [
          {
            label: "Ski outfits",
            link: "/women/outfits/ski",
          },
          {
            label: "Snowboard outfits",
            link: "/women/outfits/snowboard",
          },
        ],
      },
      {
        label: "New arrivals",
        link: "/",
      },
      {
        label: "Sale",
        link: "/",
      },
      {
        label: "Renewed",
        link: "/",
      },
      {
        label: "Jackets",
        link: "/",
        positionInSubMenu: 1,
        imageSrc: "/product1.avif",
        subLinks: [
          {
            label: "Snowboard Jackets",
            link: "/",
          },
          {
            label: "Ski Jackets",
            link: "/",
          },
          {
            label: "Outdoor Jackets",
            link: "/",
          },
        ],
      },
      {
        label: "Pants",
        link: "/",
        positionInSubMenu: 1,
        imageSrc: "/product2.avif",
        subLinks: [
          {
            label: "Snowboard Pants",
            link: "/",
          },
          {
            label: "Ski Pants",
            link: "/",
          },
          {
            label: "Outdoor Pants",
            link: "/",
          },
        ],
      },
      {
        label: "Leggings",
        link: "/",
        positionInSubMenu: 1,
        imageSrc: "/product2.avif",
      },
      {
        label: "Ski goggles",
        link: "/",
        positionInSubMenu: 1,
        imageSrc: "/product2.avif",
      },
      {
        label: "Fleece",
        link: "/",
        positionInSubMenu: 1,
        imageSrc: "/product2.avif",
      },
      {
        label: "Base Layers",
        link: "/",
        positionInSubMenu: 1,
        imageSrc: "/product2.avif",
      },
      {
        label: "Hoodies",
        link: "/",
        positionInSubMenu: 2,
        imageSrc: "/product2.avif",
      },
      {
        label: "T-shirts",
        link: "/",
        positionInSubMenu: 2,
        imageSrc: "/product2.avif",
      },
      {
        label: "Beanies",
        link: "/",
        positionInSubMenu: 2,
        imageSrc: "/product2.avif",
      },
      {
        label: "Snowboard gloves",
        link: "/",
        positionInSubMenu: 2,
        imageSrc: "/product2.avif",
      },
      {
        label: "Ski Hemlemt",
        link: "/",
        positionInSubMenu: 2,
        imageSrc: "/product2.avif",
      },
      {
        label: "Facemasks",
        link: "/",
        positionInSubMenu: 2,
        imageSrc: "/product2.avif",
      },
      {
        label: "Ski socks",
        link: "/",
        positionInSubMenu: 3,
        imageSrc: "/product2.avif",
      },
    ],
  },
  {
    label: "Sale",
    link: "/best-seller",
  },
  {
    label: "Create Outfit",
    link: "/best-seller",
  },
];

export const mockProducts: Product[] = [
  {
    id: "prod-001",
    images: ["/product1.avif"],
    name: "Summit Jacket",
    price: 199,
    sellingPrice: 149,
    color: "Black",
    gender: "men",
    size: "xl",
    category: "jackets",
  },
  {
    id: "prod-002",
    images: ["/product2.avif"],
    name: "Trail Runner Shoes",
    price: 129,
    sellingPrice: 99,
    color: "Red",
    gender: "women",
    size: "md",
    category: "shoes",
  },
  {
    id: "prod-003",
    images: ["/product1.avif"],
    name: "Alpine Hoodie",
    price: 89,
    color: "Grey",
    gender: "men",
    size: "md",
    category: "hoodies",
  },
  {
    id: "prod-004",
    images: ["/product2.avif"],
    name: "Cozy Beanie",
    price: 25,
    sellingPrice: 20,
    color: "Blue",
    gender: "women",
    size: "sm",
    category: "accessories",
  },
  {
    id: "prod-005",
    images: ["/product1.avif"],
    name: "Performance Tee",
    price: 35,
    color: "White",
    gender: "men",
    size: "md",
    category: "shirts",
  },
  {
    id: "prod-006",
    images: ["/product2.avif"],
    name: "Thermal Base Layer",
    price: 59,
    sellingPrice: 49,
    color: "Black",
    gender: "women",
    size: "sm",
    category: "underlayers",
  },
  {
    id: "prod-007",
    images: ["/product1.avif"],
    name: "Stretch Pants",
    price: 79,
    color: "Olive",
    gender: "men",
    size: "md",
    category: "pants",
  },
  {
    id: "prod-008",
    images: ["/product2.avif"],
    name: "Packable Vest",
    price: 119,
    sellingPrice: 99,
    color: "Navy",
    gender: "women",
    size: "xl",
    category: "vests",
  },
  {
    id: "prod-009",
    images: ["/product1.avif"],
    name: "Windbreaker",
    price: 69,
    color: "Green",
    gender: "men",
    size: "md",
    category: "jackets",
  },
  {
    id: "prod-010",
    images: ["/product2.avif"],
    name: "Everyday Backpack",
    price: 89,
    sellingPrice: 79,
    color: "Charcoal",
    gender: "women",
    size: "xl",
    category: "bags",
  },
];

export const mockUser: User = {
  id: "User123",
  name: "John Doe",
  profilePicture: "",
};

export const mockReviews: Review[] = [
  {
    id: "rev-001",
    rating: 5,
    text: "Absolutely love the Summit Jacket — warm, well-made, and looks great. Absolutely love the Summit Jacket — warm, well-made, and looks great.",
    product: mockProducts[0],
    user: mockUser,
  },
  {
    id: "rev-002",
    rating: 4,
    text: "Trail Runner Shoes are comfortable and light, perfect for my morning runs.",
    product: mockProducts[1],
    user: mockUser,
  },
  {
    id: "rev-003",
    rating: 3,
    text: "Alpine Hoodie is cozy but the fit was a bit tight for me.",
    product: mockProducts[0],
    user: mockUser,
  },
  {
    id: "rev-004",
    rating: 5,
    text: "Cozy Beanie exceeded my expectations — warm and stylish!",
    product: mockProducts[0],
    user: mockUser,
  },
  {
    id: "rev-005",
    rating: 4,
    text: "Everyday Backpack is durable with plenty of pockets; great value.",
    product: mockProducts[0],
    user: mockUser,
  },
];
