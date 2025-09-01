import React from "react";
import Img1 from "../assets/img/Link-1.png";
import Img2 from "../assets/img/Link-2.png";
import Img3 from "../assets/img/Link-3.png";
import Img4 from "../assets/img/Link-4.png";
import Img5 from "../assets/img/Link-5.png";
import Img6 from "../assets/img/Link-6.png";
import Img7 from "../assets/img/Link-7.png";

const AsideLeft = () => {
  return (
    <div className="grid grid-cols-2 p-1 md:p-4 gap-3">
      <img src={Img1} alt="link 1" className="w-full h-full" />
      <img src={Img2} alt="link 2" className="w-full h-full" />
      <img src={Img3} alt="link 3" className="w-full h-full col-span-2" />
      <img src={Img4} alt="link 4" className="w-full h-full" />
      <img src={Img5} alt="link 5" className="w-full h-full" />
      <img src={Img6} alt="link 6" className="w-full h-full" />
      <img src={Img7} alt="link 7" className="w-full h-full" />
    </div>
  );
};

export default AsideLeft;
