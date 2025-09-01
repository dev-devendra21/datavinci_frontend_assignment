import { useState } from "react";
import info from "../assets/img/info.png";
import triangle from "../assets/img/triangle.png";
import heart from "../assets/img/heart.png";
import certificate_1 from "../assets/img/certifications-1.png";
import certificate_2 from "../assets/img/certifications-2.png";
import certificate_3 from "../assets/img/certifications-3.png";
import certificate_4 from "../assets/img/certifications-4.png";
import certificate_5 from "../assets/img/certifications-5.png";
import certificate from "../assets/img/certifications.png";
import Tooltip from "./Tooltip";

const ProductDetails = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  return (
    <div className="p-3">
      <h1 className="text-[40px]">
        Manuka Honey <br />{" "}
        <span>
          UMF ™ <span className="text-[50px]">24+</span>
        </span>{" "}
        <br />{" "}
        <span>
          MGO <span className="text-[50px]">1122+</span>
        </span>
      </h1>
      <section className="relative">
        <button className="rounded-full text-sm px-4 py-2 bg-[#CECECE] text-[#666666]">
          <img
            src={info}
            alt="info"
            className="inline"
            onMouseEnter={() => {
              setShowTooltip(true);
            }}
          />{" "}
          What is UMF and MGO?
        </button>
        {showTooltip && (
          <div>
            <img
              src={triangle}
              alt="triangle"
              className="w-6 h-6 absolute top-[1.8rem] left-0 ml-3"
            />
            <Tooltip onClose={() => setShowTooltip(false)} />
          </div>
        )}
      </section>
      <article className="mt-10">
        <div className="flex justify-between">
          <p className="text-[18px]">The Optimiser</p>
          <p className="space-x-1">
            <img src={heart} alt="heart" className=" inline" />
            <img src={heart} alt="heart" className=" inline" />
            <img src={heart} alt="heart" className=" inline" />
            <img src={heart} alt="heart" className=" inline" />
            <img src={heart} alt="heart" className=" inline" />
            <span className="text-xs">825 REVIEWS</span>
          </p>
        </div>
        <p className="mt-5 text-[18px]">
          For those times in life when quality comes first. This pure UMF™ 24+
          Manuka Honey is powerfully active, sourced from wild and rugged
          locations around Aotearoa New Zealand and great for almost all uses.
          It has a full, delicious flavour and your body will love you for it.
        </p>
      </article>
      <ul className="flex space-x-5 mt-3">
        <li>
          <img src={certificate} alt="certificate 1" />
        </li>
        <li>
          <img src={certificate_1} alt="certificate 2" />
        </li>
        <li>
          <img src={certificate_2} alt="certificate 3" />
        </li>
        <li>
          <img src={certificate_3} alt="certificate 4" />
        </li>
        <li>
          <img src={certificate_4} alt="certificate 5" />
        </li>
        <li>
          <img src={certificate_5} alt="certificate 6" />
        </li>
      </ul>
    </div>
  );
};

export default ProductDetails;
