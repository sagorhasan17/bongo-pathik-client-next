"use client";
import { authClient } from "@/lib/auth-client";
import { Avatar, Button } from "@heroui/react";
import Link from "next/link";
import { useState } from "react";
import { FaBars, FaTimes, FaUserCircle } from "react-icons/fa";
import NavLink from "./NavLink";

const navBarLinks = (
  <>
    <li>
      <NavLink href={"/"}>Home</NavLink>
    </li>
    <li>
      <NavLink href={"/destinations"}>Destinations</NavLink>
    </li>
    <li>
      <NavLink href={"/add-destinations"}>Add Destination</NavLink>
    </li>
    <li>
      <NavLink href={"/my-bookings"}>My Bookings</NavLink>
    </li>
    <li>
      <NavLink href={"/admin"}>Admin</NavLink>
    </li>
  </>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const userInfo = authClient.useSession();
  const user = userInfo.data?.user;
  const handleLogout = async () => {
    await authClient.signOut();
  };
  console.log(user);

  return (
    <div className="border-b px-4">
      <nav className="flex justify-between items-center py-3 container mx-auto w-full">
        {/* Logo */}
        <div className="cursor-pointer">
          <Link href="/" className="flex gap-2 items-center">
            <h3 className="text-xl sm:text-2xl font-bold tracking-[0.02em] text-emerald-500">
              Bongo Pathik
            </h3>
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-5 text-sm">
          {navBarLinks}
        </ul>

        {/* Desktop Right Side */}
        <div className="hidden lg:flex gap-4 items-center">
          <ul className="flex items-center gap-2 text-sm">
            {user ? (
              <>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-blue-400">
                    {" "}
                    {`Welcome, ${user?.name || "User"}`}
                  </span>
                  <Link href={"/profile"} className="flex items-center gap-2">
                    <Avatar>
                      <Avatar.Image
                        alt={user?.name || "User Avatar"}
                        src={user?.image || "https://i.pravatar.cc/150?img=3"}
                      />
                      <Avatar.Fallback>
                        {user.name?.charAt(0) || "U"}
                      </Avatar.Fallback>
                    </Avatar>
                  </Link>
                </div>

                <li>
                  <Button onClick={handleLogout} variant="danger">
                    Logout
                  </Button>
                </li>
              </>
            ) : (
              <>
                <Link href={"/profile"} className="flex items-center">
                  <FaUserCircle className="text-2xl" />
                </Link>
                <li>
                  <Link href={"/signup"}>
                    <Button variant="outline">SignUp</Button>
                  </Link>
                </li>

                <li>
                  <Link href={"/signin"}>
                    <Button variant="secondary">SignIn</Button>
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-2xl"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden pb-5">
          <ul className="flex flex-col gap-4 text-sm mb-5">{navBarLinks}</ul>

          <div className="flex flex-col gap-3">
            <Link href={"/profile"} className="flex items-center">
              <FaUserCircle className="text-2xl mr-2" />
              <Button variant="ghost">Profile</Button>
            </Link>

            <Link href={"/signup"}>
              <Button variant="outline" className="w-full">
                SignUp
              </Button>
            </Link>

            <Link href={"/signin"}>
              <Button variant="secondary" className="w-full">
                SignIn
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
