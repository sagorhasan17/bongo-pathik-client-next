import { getDestinationsData } from "@/lib/fetchData";
import DestinationCard from "./shared/DestinationCard";

const AllDestination = async () => {
  const destinations = await getDestinationsData();
  const popularDestinations = destinations.filter((dest) => dest.rating >= 4.8);
  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold text-center mt-10 mb-6">
        Popular Destinations
      </h1>
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularDestinations.map((destination) => (
            <DestinationCard key={destination._id} destination={destination} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllDestination;
