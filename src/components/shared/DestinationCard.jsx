"use client";

import { Button, Chip } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaStar } from "react-icons/fa";

const DestinationCard = ({ destination }) => {
  const {
    _id,
    destinationName,
    district,
    category,
    tourCost,
    duration,
    rating,
    imageUrl,
    description,
  } = destination;

  return (
    <div className="group overflow-hidden rounded-[2rem] border border-emerald-100 bg-white shadow-[0_10px_40px_rgba(16,185,129,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(16,185,129,0.15)]">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={imageUrl}
          alt={destinationName}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />

        <div className="absolute top-4 left-4">
          <Chip
            className="bg-emerald-500 text-white border-none font-medium px-3"
            radius="full"
            size="sm"
          >
            {category}
          </Chip>
        </div>

        <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-yellow-500 shadow">
          <FaStar className="text-xs" />
          {rating}
        </div>

        <div className="absolute bottom-5 left-5 text-white">
          <h2 className="text-2xl font-bold tracking-tight">
            {destinationName}
          </h2>

          <div className="mt-2 flex items-center gap-2 text-sm text-gray-200">
            <FaMapMarkerAlt className="text-emerald-400" />
            <span>{district}, Bangladesh</span>
          </div>
        </div>
      </div>

      <div className="p-5">
        <p className="line-clamp-3 text-sm leading-7 text-gray-600">
          {description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl bg-emerald-50 p-4">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <FaClock className="text-emerald-500" />
            <span>{duration}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-700">
            <FaCalendarAlt className="text-emerald-500" />
            <span>Available</span>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400">Starting From</p>

            <h3 className="text-2xl font-bold text-emerald-600">
              ৳ {tourCost}
            </h3>
          </div>

          <Link href={`/destinations/${_id}`}>
            <Button
              radius="full"
              className="bg-emerald-500 px-6 font-semibold text-white shadow-lg shadow-emerald-200 transition-all duration-300 hover:bg-emerald-600"
            >
              Explore
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
