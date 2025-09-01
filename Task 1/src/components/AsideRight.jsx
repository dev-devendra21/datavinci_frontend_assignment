import React, { useState } from "react";

import Img1 from "../assets/img/Manuka_mobile.png";
import Img2 from "../assets/img/paints-1.png";
import Img3 from "../assets/img/paints-2.png";
import Img4 from "../assets/img/paints-3.png";
import Img5 from "../assets/img/paints-4.png";
import Img6 from "../assets/img/paints-5.png";
import Img7 from "../assets/img/paints-6.png";

import prev from "../assets/img/prev.png";
import next from "../assets/img/next.png";

import product_1 from "../assets/img/first.png";
import product_2 from "../assets/img/second.png";
import product_3 from "../assets/img/third.png";

import dropdown from "../assets/img/drop_down.png";
import membership from "../assets/img/membership.png";

import afterPay from "../assets/img/after_pay.png";
import info from "../assets/img/info.png";

const images = [
  {
    id: 1,
    image: Img1,
  },
  {
    id: 2,
    image: Img2,
  },
  {
    id: 3,
    image: Img3,
  },
  {
    id: 4,
    image: Img4,
  },
  {
    id: 5,
    image: Img5,
  },
  {
    id: 6,
    image: Img6,
  },
  {
    id: 7,
    image: Img7,
  },
];

const AsideRight = () => {
  const [count, setCount] = useState(1);

  function handleCount(type) {
    if (type === "decrease" && count > 1) {
      setCount(count - 1);
    }
    if (type === "increase") {
      setCount(count + 1);
    }
  }

  return (
    <>
      <div className="p-4">
        <p className="text-sm">Size (Select One)</p>
        <p className="text-[18px]">Variant: 125g | 4.4oz</p>
        <ul className="flex gap-2 flex-wrap">
          {images.map((image) => (
            <li
              key={image.id}
              className="hover:border  hover:border-[#E87722] cursor-pointer rounded-[15px] p-2"
            >
              <img src={image.image} alt="" className="w-20 h-20" />
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <p>PAYMENT OPTIONS (SELECT ONE)</p>
          <div className="mt-5 bg-[#F2F2F2] p-4 rounded-[20px] md:flex md:items-center md:justify-center md:gap-2">
            <div className="flex justify-around items-center bg-[#F1B434] rounded-full px-4 py-2 text-white w-full mb-3">
              <p className="text-center">
                One-time
                <br />
                purchase
              </p>
              <p className="text-center">
                $55.88
                <br />
                USD
              </p>
            </div>
            <div className="flex justify-around items-center bg-[#FFFFFF] rounded-full px-4 py-2  w-full border border-[#F1B434]">
              <p className="text-center">
                Subscribe & save
                <br />
                20%
              </p>
              <p className="text-center">
                $44.70
                <br />
                USD
              </p>
            </div>
          </div>
        </div>
        <div className="mt-5">
          <p>SELECT QUANTITY</p>
          <section className="md:flex justify-between md:gap-10">
            <div className="mt-5 flex justify-between items-center bg-[#F1B434] p-4 rounded-full text-white md:w-[200px]">
              <button onClick={() => handleCount("decrease")}>-</button>
              <p>{count}</p>
              <button onClick={() => handleCount("increase")}>+</button>
            </div>
            <div className="md:flex-1">
              <button className="mt-5 w-full bg-[#313131] p-4 rounded-full text-white uppercase">
                Add to cart
              </button>
            </div>
          </section>
        </div>
        <div className="mt-5 bg-[#F2F2F2] rounded-md">
          <div className="flex justify-center gap-5 items-center p-4">
            <img src={prev} alt="prev" />
            <p className="text-xl">Beauty Bundle</p>
            <img src={next} alt="next" />
          </div>
          <section className="p-4 md:flex gap-3">
            <div>
              <div className="flex justify-center md:justify-start">
                <img src={product_1} alt="product one" className="w-20 h-20" />
              </div>
              <p className="text-center text-[18px] font-semibold mt-2">
                UMF 20+
              </p>
              <p className="border mt-2 border-[#CECECE] rounded-full p-1 text-center">
                250g <img src={dropdown} alt="drop down" className=" inline" />
              </p>
            </div>
            <p className="text-2xl mt-6 text-center md:text-left">+</p>
            <div>
              <div className="flex justify-center md:justify-start">
                <img src={product_2} alt="product two" className="w-20 h-20" />
              </div>
              <p className="text-center text-[18px] font-semibold mt-2">
                UMF 24+
              </p>
              <p className="border mt-2  border-[#CECECE] rounded-full p-1 text-center">
                250g <img src={dropdown} alt="drop down" className=" inline" />
              </p>
            </div>
            <p className="text-2xl mt-6 text-center md:text-left">+</p>
            <div>
              <div className="flex justify-center md:justify-start">
                <img
                  src={product_3}
                  alt="product three"
                  className="w-20 h-20"
                />
              </div>
              <p className="text-center text-[18px] font-semibold mt-2">
                Wooden Spoon
              </p>
            </div>
            <div className="mt-7">
              <p>
                <span className="line-through">$478.75 USD</span>{" "}
                <span className="text-[18px] font-semibold">$430.88 USD</span>{" "}
                <span className="text-[#09801A]">Save 10%</span>
              </p>
              <button className="mt-3 w-full bg-[#313131] p-4 rounded-full text-white uppercase">
                Add Bundle to Cart
              </button>
            </div>
          </section>
        </div>
        <section>
          <div className="p-4 md:flex md:gap-2 md:items-center">
            <img
              src={membership}
              alt="membership"
              className="w-8 h-8 bg-white rounded-full p-1"
            />
            <p>Colourclub members earn up to</p>
            <p className="text-[#F39C12] text-[18px] rounded-full bg-white inline p-1">
              56
            </p>
            <p>reward points when buy this item.</p>
            <p>Sign up or log in</p>
          </div>
          <section>
            <div className=" space-y-6">
              <div className="flex justify-between text-sm text-gray-700 border-b pb-4">
                <div>
                  <p className="font-medium">DELIVERY</p>
                  <p>FREE DELIVERY ON ORDERS OVER $30</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">ESTIMATED DELIVERY DATE:</p>
                  <p>Jun 9 - Jun 13</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-700 border-b pb-4">
                <p>or 4 interest-free payments of</p>
                <span>$13.97</span>
                <div className="flex items-center gap-1">
                  <img src={afterPay} alt="Afterpay" className="h-4" />
                  <img src={info} alt="info" className="h-4" />
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-medium text-gray-800">UMF™ SCALE</p>
                <div className="flex gap-2 text-xs text-gray-600 overflow-x-auto w-full">
                  <span className="border-b-2 border-[#E87722] pb-1 px-2">
                    UMF™ 10+
                  </span>
                  <span className="border-b-2 border-[#E10600] pb-1 px-2">
                    UMF™ 15+
                  </span>
                  <span className="border-b-2 border-[#CE0F69] pb-1 px-2">
                    UMF™ 20+
                  </span>
                  <span className="border-b-4 border-pink-[#830065] pb-1 px-2  text-[#830065]">
                    UMF™ 24+
                  </span>
                  <span className="border-b-2 border-[#0085CA] pb-1 px-2">
                    UMF™ 26+
                  </span>
                  <span className="border-b-2 border-[#3BAD4E] pb-1 px-2">
                    UMF™ 28+
                  </span>
                  <span className="border-b-2 border-[#203E96] pb-1 px-2">
                    UMF™ 30+
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-medium text-gray-800">TASTE PROFILE</p>
                <div
                  className="relative h-[0.8px]  rounded-full"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #E87722, #E10600, #CE0F69, #830065, #0085CA, #3BAD4E, #203E96)",
                  }}
                >
                  <div className="absolute left-1/2 top-1/2 -translate-y-1/2 w-4 h-4 bg-black rounded-full"></div>
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Clean &amp; Intense</span>
                  <span>Bold &amp; Intense</span>
                </div>
              </div>
            </div>
          </section>
        </section>
      </div>
    </>
  );
};

export default AsideRight;
