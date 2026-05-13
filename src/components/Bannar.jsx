import { Button } from "@heroui/react";
import Link from "next/link";

const Banner = () => {
  return (
    <div className="bg-[url('https://www.tbsnews.net/sites/default/files/styles/infograph/public/images/2025/11/13/pic_01_0.jpg')] min-h-[70vh] md:h-[60vh] w-full bg-cover bg-no-repeat bg-center flex items-center shadow-2xl">
      {/* Overlay */}
      <div className="w-full min-h-[70vh] md:h-full bg-black/50 flex items-center py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full text-white">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 max-w-2xl leading-tight">
            Discover Your Next Adventure with Bongo Pathik
          </h1>

          <p className="text-base sm:text-lg md:text-xl mb-6 max-w-xl text-gray-200 leading-relaxed">
            Explore the world with us. Discover amazing destinations, book your
            next adventure, and create unforgettable memories.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="#">
              <Button className="w-full sm:w-auto bg-linear-to-r from-pink-500 via-purple-500 bg-red-500">
                Book Now
              </Button>
            </Link>

            <Link href="/about">
              <Button variant="outline" className="w-full sm:w-auto text-white">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
