export type NavLink = {
  label: string;
  link: string;
  imageSrc?: string;
  subLinks?: (NavLink & {
    positionInSubMenu?: 0 | 1 | 2 | 3;
  })[];
};

export type Product = {
  id: string;
  images: string[];
  video?: string;
  name: string;
  price: number;
  sellingPrice?: number;
  color: string;
  gender: "men" | "women";
  size: "sm" | "xl" | "md";
  category: string;
};

export type User = {
  id: string;
  name: string;
  profilePicture?: string;
  orders?: string[];
};

export type Review = {
  id: string;
  rating: 0 | 1 | 2 | 3 | 4 | 5;
  text: string;
  product?: Product;
  user: User;
};

export type IgFeed = { image: string; shopCount: number };
