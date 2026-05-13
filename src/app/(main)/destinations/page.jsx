import DestinationCard from "@/components/shared/DestinationCard";
import { getDestinationsData } from "@/lib/fetchData";

const DestinationsPage = async () => {
  const destinations = await getDestinationsData();
  return (
    <div>
      <h1 className="text-3xl font-bold text-center mt-10 mb-6">
        All Destinations
      </h1>
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination) => (
            <DestinationCard key={destination._id} destination={destination} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DestinationsPage;
