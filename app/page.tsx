import InstagramFeed from "@/components/InstagramFeed";
import MediaBackground from "@/components/MediaBackground";
import PageTitleBar from "@/components/menu/PageTitleBar";
import ProductCard from "@/components/ProductCard";
import ReviewCard from "@/components/ReviewCard";
import { Button } from "@/components/ui/button";
import { mockProducts, mockReviews } from "@/constants";
import {
  CheckCircle,
  CheckCircle2,
  ChevronRight,
  Heart,
  PlayIcon,
  ShoppingBag,
  Star,
} from "lucide-react";
import { Play } from "next/font/google";
import Image from "next/image";

const productsStyles: {
  name: string;
  count: number;
  mediaUrl: string;
  mediaType: "video" | "image";
}[] = [
  {
    name: "Carvings",
    count: 28,
    mediaUrl: "/product1.avif",
    mediaType: "image",
  },
  {
    name: "Jungle",
    count: 20,
    mediaUrl: "/product2.avif",
    mediaType: "image",
  },
  {
    name: "Spartan",
    count: 39,
    mediaUrl: "/product2.avif",
    mediaType: "image",
  },
  {
    name: "Doodle",
    count: 10,
    mediaUrl: "/product1.avif",
    mediaType: "image",
  },
];

export default function Home({}: {}) {
  const rating = {
    value: 4.5,
    count: 15000,
  } as const;

  return (
    <main className="space-y-12 pb-12">
      <header className="w-full h-[80vh] ">
        <MediaBackground
          className="container py-10 justify-end gap-6"
          playButtonClassName=" right-10 bottom-10"
          type="video"
          url="/heroWeb.mp4"
          loop
        >
          <h1 className=" p-2  bg-white self-start">Spartan collection</h1>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 ">
              <Button className=" bg-white text-black font-bold p-6! rounded-none">
                Men
                <ChevronRight />
              </Button>
              <Button className=" bg-white text-black font-bold p-6! rounded-none">
                Women
                <ChevronRight />
              </Button>
            </div>
          </div>
        </MediaBackground>
      </header>
      <section>
        <div className="container py-4">
          <h2>Shop New Style</h2>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {productsStyles.map((item) => (
            <div className="aspect-315/600 text-white">
              <MediaBackground
                url={item.mediaUrl}
                type={item.mediaType}
                className=" justify-end gap-2 p-10 from-transparent to-black/70 bg-linear-180"
              >
                <h1>{item.name}</h1>
                <p>{item.count} products</p>
              </MediaBackground>
            </div>
          ))}
        </div>
      </section>
      <section>
        <div className="container py-4">
          <h2>Women</h2>
        </div>
        <div className="flex gap-2 flex-nowrap w-full overflow-x-scroll container pb-4">
          {mockProducts.map((item) => (
            <ProductCard key={item.id} {...item} />
          ))}
        </div>
      </section>
      <section>
        <div className="container py-4">
          <h2>Men</h2>
        </div>
        <div className="flex gap-2 flex-nowrap w-full overflow-x-scroll container pb-4">
          {mockProducts.map((item) => (
            <ProductCard key={item.id} {...item} />
          ))}
        </div>
      </section>
      <section className=" px-[10%]">
        <div className="grid grid-cols-2 gap-16 items-center ">
          <div className=" space-y-10">
            <div className="space-y-5">
              <h2 className=" text-4xl">Create outfits</h2>
              <p className=" text-2xl">
                Mix and match our winter gear to design your perfect, stylish,
                and functional outfit.
              </p>
            </div>
            <Button
              size={"lg"}
              className=" w-full bg-black rounded-none py-6 font-semibold text-xl"
            >
              Create outfit
            </Button>
            <p className="font-semibold">
              Free shipping. Free returns. All the time on all orders.
            </p>
          </div>
          <div className="h-[120vh] ">
            <MediaBackground url="/outfits.mp4" type="video"></MediaBackground>
          </div>
        </div>
      </section>
      <section className="space-y-6">
        <div className="container space-y-4">
          <h2>See how others are loving their Dope Outfit</h2>
          <p>
            Rated <b>{rating.value.toPrecision(2)}/5</b> by {rating.count}+ dope
            fans
          </p>
        </div>
        <div className="flex items-stretch gap-3 w-full overflow-x-scroll container pb-4">
          {mockReviews.map((item) => {
            return (
              <div key={item.id}>
                <div className="w-[23vw] h-full">
                  <ReviewCard {...item} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="space-y-6 container">
        <div className=" space-y-4">
          <h2>Join the 1.4 million Dope Snow Community</h2>
          <p>
            Tag <b>@dopesnow</b> on Instagram for a chance to have your pic
            featured.
          </p>
        </div>
        <InstagramFeed />
      </section>
      <div className=" container text-xs">
        <div className="p-4 space-y-1 bg-gray-100 rounded-sm">
          <p className="font-semibold">
            Dope Snow® - Snowboard, Ski & Outdoor Wear
          </p>
          <p>
            Dope Snow® is the official online store for Dope Snow apparel in the
            United States. Find snowboard, ski, and outdoor wear, including
            snowboard jackets, ski jackets, snowboard pants, and ski pants,
            available in a range of colors and sizes. All orders include free
            shipping and easy returns. We also offer technical base layers and
            recycled fleeces designed to keep you comfortable while you're out
            on the mountain.
          </p>
        </div>
      </div>
    </main>
  );
}
