"use client";

import { Spinner } from "@heroui/react";

const RootLoading = () => {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-br from-emerald-50 via-white to-green-50 px-4">
      <div className="relative z-10 w-full max-w-sm overflow-hidden rounded-[2rem] border border-emerald-100/80 bg-white/80 p-10 text-center shadow-[0_20px_70px_rgba(16,185,129,0.10)] backdrop-blur-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-black tracking-tight text-emerald-600">
            Bongo Pathik
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Exploring Bangladesh beautifully
          </p>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute h-24 w-24 rounded-full bg-emerald-400/20 blur-2xl" />

          <Spinner size="lg" color="success" />
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-bold text-gray-900">
            Loading Your Journey...
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            Preparing amazing destinations and travel experiences for you.
          </p>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-emerald-500 [animation-delay:-0.3s]" />

          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-emerald-400 [animation-delay:-0.15s]" />

          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-lime-400" />
        </div>
      </div>
    </section>
  );
};

export default RootLoading;
