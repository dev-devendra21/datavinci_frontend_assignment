import { useState } from "react";
import menu from "../assets/img/menu.png";
import logo from "../assets/img/logo.png";
import profile from "../assets/img/profile.png";
import searchBar from "../assets/img/search_bar.png";
import shoppingBag from "../assets/img/shopping_bag.png";
import close from "../assets/img/close.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <>
      <nav className="flex justify-between items-center p-5">
        <section className="md:hidden">
          <img
            src={isMenuOpen ? close : menu}
            alt="menu"
            className="w-5 h-5"
            onClick={handleMenuClick}
          />
        </section>
        <section className="hidden md:block">
          <button className="rounded-full border px-4 py-2">
            WHICH MANUKA IS FOR ME?
          </button>
        </section>
        <section className="flex items-center justify-between">
          <ul className="space-x-8 mr-10 hidden md:flex">
            <li>Shop</li>
            <li>Explore</li>
          </ul>
          <img src={logo} alt="logo" className="w-25 h-15 md:w-35 md:h-20" />
          <ul className="space-x-8 hidden md:flex ml-10">
            <li>About</li>
            <li>Rewards</li>
            <li>Contact</li>
          </ul>
        </section>
        <section>
          <ul className="flex space-x-4">
            <li>
              <img
                src={profile}
                alt="profile"
                className="w-5 h-5 md:w-6 md:h-6"
              />
            </li>
            <li>
              <img
                src={searchBar}
                alt="search bar"
                className="w-5 h-5 md:w-6 md:h-6"
              />
            </li>
            <li className="relative">
              <span className="absolute top-[-5px] right-[-3px] w-5 h-5  rounded-full bg-[#F1B434] flex items-center justify-center text-xs">
                0
              </span>
              <img
                src={shoppingBag}
                alt="shopping bag"
                className="w-5 h-5 md:w-6 md:h-6"
              />
            </li>
          </ul>
        </section>
      </nav>

      <section
        className={`fixed top-20 w-[85%] h-screen bg-[#fbf9f6] backdrop-blur shadow p-4 z-10 transition-all duration-300 ease-in-out
    ${isMenuOpen ? "left-0" : "left-[-100%]"}
  `}
      >
        <ul className="space-y-4">
          <li>Shop</li>
          <li>Explore</li>
          <li>About</li>
          <li>Rewards</li>
          <li>Contact</li>
        </ul>
      </section>
    </>
  );
};

export default Navbar;
