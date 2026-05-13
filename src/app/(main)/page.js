import AllDestination from "@/components/AllDestination";
import Banner from "@/components/Bannar";

export default function Home() {
  return (
    <div>
      <Banner />
      <AllDestination />
      <div className="container mx-auto bg-base-200">
        <h2 className="text-3xl font-bold text-center mt-10 mb-6">
          Welcome to Bongo Pathik
        </h2>
        <p className="text-center text-gray-600 mb-10">
          Explore the world with us. Discover amazing destinations, book your
          next adventure, and create unforgettable memories.
        </p>
    </div>
    </div>
   
  );
}
