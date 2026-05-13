import { UpdateModal } from "@/components/shared/UpdateModal";
import { getDestinationById } from "@/lib/fetchData";
import Image from "next/image";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaStar,
} from "react-icons/fa";

const DestinationDetailsPage = async ({ params }) => {
  const { id } = await params;

  const destination = await getDestinationById(id);

  const {
    destinationName,
    district,
    category,
    tourCost,
    duration,
    tourDate,
    imageUrl,
    description,
    rating,
  } = destination;

  return (
    <section className="min-h-screen bg-linear-to-br from-emerald-50 via-white to-green-50 px-4 py-10 md:py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          {/* Left Side */}
          <div className="xl:col-span-6">
            <div className="sticky top-24 overflow-hidden rounded-[2rem] border border-emerald-100 bg-white shadow-[0_20px_60px_rgba(16,185,129,0.10)]">
              <div className="relative h-88 md:h-150 w-full">
                <Image
                  src={imageUrl}
                  alt={destinationName}
                  fill
                  priority
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

                {/* Top */}
                <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                  <span className="rounded-full bg-emerald-500 px-4 py-2 text-xs md:text-sm font-semibold text-white shadow-lg">
                    {category}
                  </span>

                  <div className="flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-bold text-gray-800 shadow-lg backdrop-blur-xl">
                    <FaStar className="text-yellow-500" />
                    {rating}/5
                  </div>
                </div>

                {/* Bottom */}
                <div className="absolute bottom-7 left-7 right-7">
                  <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
                    {destinationName}
                  </h1>

                  <div className="mt-4 flex items-center gap-2 text-sm md:text-base text-emerald-100">
                    <FaMapMarkerAlt className="text-emerald-400" />
                    <span>{district}, Bangladesh</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="overflow-hidden mt-3 rounded-[2rem] bg-linear-to-r from-emerald-500 to-green-500 p-8 text-white shadow-[0_20px_50px_rgba(16,185,129,0.25)]">
              <h2 className="text-3xl font-bold tracking-tight">
                Ready for Your Next Adventure?
              </h2>

              <p className="mt-4 max-w-xl text-emerald-50 leading-8">
                Discover breathtaking beauty, local culture, delicious foods,
                and unforgettable travel experiences in {destinationName}.
              </p>

              <button className="mt-7 h-13 rounded-2xl bg-white px-8 text-sm font-semibold text-emerald-600 transition-all duration-300 hover:scale-[1.03] hover:bg-emerald-50">
                Book Your Tour
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div className="xl:col-span-6 space-y-6">
            {/* Description */}
            <div className="rounded-[2rem] border border-emerald-100 bg-white p-6 md:p-8 shadow-[0_10px_40px_rgba(16,185,129,0.08)]">
              <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1 text-sm font-medium text-emerald-700">
                Travel Destination
              </span>

              <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900">
                Explore {destinationName}
              </h2>

              <p className="mt-5 text-gray-600 leading-8 text-sm md:text-base">
                {description}
              </p>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Cost */}
              <div className="rounded-[2rem] border border-emerald-100 bg-white p-6 shadow-[0_10px_40px_rgba(16,185,129,0.08)]">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Tour Cost</p>

                    <h3 className="mt-3 text-4xl font-bold text-emerald-600">
                      ৳ {tourCost}
                    </h3>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                    <FaMoneyBillWave className="text-2xl" />
                  </div>
                </div>
              </div>

              {/* Duration */}
              <div className="rounded-[2rem] border border-emerald-100 bg-white p-6 shadow-[0_10px_40px_rgba(16,185,129,0.08)]">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Duration</p>

                    <h3 className="mt-3 text-4xl font-bold text-gray-900">
                      {duration}
                    </h3>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                    <FaClock className="text-2xl" />
                  </div>
                </div>
              </div>

              {/* Tour Date */}
              <div className="sm:col-span-2 rounded-[2rem] border border-emerald-100 bg-white p-6 shadow-[0_10px_40px_rgba(16,185,129,0.08)]">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Upcoming Tour Date</p>

                    <h3 className="mt-3 text-3xl font-bold text-gray-900">
                      {tourDate}
                    </h3>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                    <FaCalendarAlt className="text-2xl" />
                  </div>
                </div>
              </div>
              <div className="sm:col-span-2">
                <UpdateModal destination={destination} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DestinationDetailsPage;
