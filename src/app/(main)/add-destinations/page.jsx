"use client";

import { useState } from "react";

const AddDestinationPage = () => {
  const [loading, setLoading] = useState(false);
  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const destination = Object.fromEntries(formData.entries());

    const destinationRes = await fetch("http://localhost:5000/destinations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(destination),
    });

    if (destinationRes.ok) {
      setLoading(false);
      alert("Destination added successfully!");
      console.log(destination);
    } else {
      setLoading(false);
      alert("Failed to add destination. Please try again.");
    }
  };

  return (
    <section className="min-h-screen bg-linear-to-br from-emerald-50 via-white to-green-50 px-4 py-10 md:py-16">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-1 text-sm font-medium text-emerald-700">
            Bangladesh Travel Admin
          </span>

          <h1 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
            Add New Destination
          </h1>

          <p className="mt-3 text-gray-500 leading-7 text-sm md:text-base max-w-2xl mx-auto">
            Add beautiful tourist places from Bangladesh and manage travel
            experiences with a modern dashboard.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-emerald-100/80 bg-white/90 backdrop-blur-xl shadow-[0_20px_70px_rgba(16,185,129,0.08)]">
          <div className="h-1.5 w-full bg-linear-to-r from-emerald-400 via-green-500 to-lime-400" />

          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-100/40 blur-3xl" />

          <form
            onSubmit={onSubmit}
            className="relative z-10 p-5 sm:p-8 md:p-10"
          >
            <div className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Destination Name
                </label>

                <input
                  name="destinationName"
                  type="text"
                  placeholder="Sajek Valley"
                  className="w-full h-13 rounded-2xl border border-gray-200 bg-white/80 px-5 text-sm text-gray-700 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    District
                  </label>

                  <select
                    name="district"
                    className="w-full h-13 rounded-2xl border border-gray-200 bg-white/80 px-5 text-sm text-gray-700 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                    required
                  >
                    <option value="">Select District</option>
                    <option value="Cox's Bazar">{"Cox's Bazar"}</option>
                    <option value="Bandarban">Bandarban</option>
                    <option value="Rangamati">Rangamati</option>
                    <option value="Khagrachari">Khagrachari</option>
                    <option value="Sylhet">Sylhet</option>
                    <option value="Sunamganj">Sunamganj</option>
                    <option value="Srimangal">Srimangal</option>
                    <option value="Chattogram">Chattogram</option>
                    <option value="Kuakata">Kuakata</option>
                    <option value="Bagerhat">Bagerhat</option>
                    <option value="Rajshahi">Rajshahi</option>
                    <option value="Panchagarh">Panchagarh</option>
                    <option value="Dinajpur">Dinajpur</option>
                    <option value="Jaflong">Jaflong</option>
                    <option value="Saint Martin">Saint Martin</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Category
                  </label>

                  <select
                    name="category"
                    required
                    className="w-full h-13 rounded-2xl border border-gray-200 bg-white/80 px-5 text-sm text-gray-700 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                  >
                    <option value="Hill Track">Hill Track</option>
                    <option value="Sea Beach">Sea Beach</option>
                    <option value="Nature">Nature</option>
                    <option value="Historical Place">Historical Place</option>
                    <option value="Tea Garden">Tea Garden</option>
                    <option value="Adventure">Adventure</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Tour Cost (BDT)
                  </label>

                  <input
                    name="tourCost"
                    type="number"
                    placeholder="e.g. 4500"
                    className="w-full h-13 rounded-2xl border border-gray-200 bg-white/80 px-5 text-sm text-gray-700 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Tour Duration
                  </label>

                  <input
                    name="duration"
                    type="text"
                    required
                    placeholder="e.g. 3 Days / 2 Nights"
                    className="w-full h-13 rounded-2xl border border-gray-200 bg-white/80 px-5 text-sm text-gray-700 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Tour Date
                </label>

                <input
                  name="tourDate"
                  type="date"
                  required
                  className="w-full h-13 rounded-2xl border border-gray-200 bg-white/80 px-5 text-sm text-gray-700 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Destination Image URL
                </label>

                <input
                  name="imageUrl"
                  type="url"
                  required
                  placeholder="https://example.com/sajek-valley.jpg"
                  className="w-full h-13 rounded-2xl border border-gray-200 bg-white/80 px-5 text-sm text-gray-700 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Description
                </label>

                <textarea
                  name="description"
                  rows={6}
                  placeholder="Describe the beauty of Sajek Valley, nearby attractions, travel experience, hotels, foods, and activities..."
                  className="w-full rounded-3xl border border-gray-200 bg-white/80 p-5 text-sm text-gray-700 outline-none transition-all duration-300 placeholder:text-gray-400 resize-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                />
              </div>
            </div>

            <div className="mt-8 flex flex-col-reverse sm:flex-row justify-end gap-4">
              <button
                type="button"
                className="w-full sm:w-auto h-12 rounded-2xl border border-red-200 bg-white px-8 text-sm font-medium text-red-500 transition-all duration-300 hover:bg-red-50 cursor-pointer disabled:bg-red-100 disabled:cursor-not-allowed"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="w-full sm:w-auto h-12 rounded-2xl bg-emerald-500 px-8 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition-all duration-300 hover:bg-emerald-600 hover:shadow-emerald-300 cursor-pointer disabled:bg-emerald-300 disabled:shadow-none disabled:cursor-not-allowed"
              >
                {loading ? "Adding..." : "Add Destination"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AddDestinationPage;
