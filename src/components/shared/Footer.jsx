import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-emerald-100 bg-white">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-emerald-500/5 via-transparent to-lime-400/5 blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14">
          {/* Brand */}
          <div className="space-y-5 sm:col-span-2 lg:col-span-1">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-emerald-500">
                Bongo Pathik
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-600 max-w-sm">
                Discover beautiful destinations, explore travel experiences, and
                create unforgettable memories with Bongo Pathik.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <Link
                href="#"
                className="h-10 w-10 rounded-full border border-emerald-100 flex items-center justify-center text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all duration-300"
              >
                <FaFacebookF className="text-sm" />
              </Link>

              <Link
                href="#"
                className="h-10 w-10 rounded-full border border-emerald-100 flex items-center justify-center text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all duration-300"
              >
                <FaInstagram className="text-sm" />
              </Link>

              <Link
                href="#"
                className="h-10 w-10 rounded-full border border-emerald-100 flex items-center justify-center text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all duration-300"
              >
                <FaTwitter className="text-sm" />
              </Link>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-5">
              Explore
            </h3>

            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <Link
                  href="/destinations"
                  className="hover:text-emerald-500 transition"
                >
                  Destinations
                </Link>
              </li>

              <li>
                <Link
                  href="/packages"
                  className="hover:text-emerald-500 transition"
                >
                  Travel Packages
                </Link>
              </li>

              <li>
                <Link
                  href="/popular-places"
                  className="hover:text-emerald-500 transition"
                >
                  Popular Places
                </Link>
              </li>

              <li>
                <Link
                  href="/blogs"
                  className="hover:text-emerald-500 transition"
                >
                  Travel Blogs
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-5">
              Company
            </h3>

            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <Link
                  href="/about"
                  className="hover:text-emerald-500 transition"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="hover:text-emerald-500 transition"
                >
                  Contact
                </Link>
              </li>

              <li>
                <Link
                  href="/terms"
                  className="hover:text-emerald-500 transition"
                >
                  Terms & Conditions
                </Link>
              </li>

              <li>
                <Link
                  href="/privacy"
                  className="hover:text-emerald-500 transition"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="space-y-5">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">
              Start Your Journey
            </h3>

            <p className="text-sm leading-7 text-gray-600">
              Explore amazing travel destinations and book your next adventure
              today with Bongo Pathik.
            </p>

            <Link
              href="/destinations"
              className="inline-flex w-full sm:w-auto items-center justify-center px-6 py-3 rounded-2xl bg-emerald-500 text-white text-sm font-medium shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition-all duration-300"
            >
              Explore Now
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 md:mt-14 h-px w-full bg-linear-to-r from-transparent via-emerald-100 to-transparent" />

        {/* Bottom */}
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-center md:text-left">
          <p className="text-xs sm:text-sm text-gray-500 leading-6">
            copyright &copy; 2026 Bongo Pathik. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-4 sm:gap-5 text-xs sm:text-sm text-gray-500">
            <Link href="/privacy" className="hover:text-emerald-500 transition">
              Privacy
            </Link>

            <Link href="/terms" className="hover:text-emerald-500 transition">
              Terms
            </Link>

            <Link href="/contact" className="hover:text-emerald-500 transition">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
