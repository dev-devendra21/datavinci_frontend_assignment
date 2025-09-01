import prevBtn from "../assets/img/carosuel_prev.png";
import nextBtn from "../assets/img/carosuel_next.png";
import backgroundImageDesktop from "../assets/img/bg-paint-1.png";
import productImageDesktop from "../assets/img/manuka.png";

const Product = () => {
  return (
    <>
      <div className="w-full flex items-center justify-center p-5 col-span-2 md:col-span-1">
        <button className="mt-10">
          <img src={prevBtn} alt="prev button" />
        </button>
        <section className="h-64 md:h-[450px] relative">
          <img
            src={backgroundImageDesktop}
            alt="background image"
            className="w-full h-full"
          />

          <img
            src={productImageDesktop}
            alt="manuka product image"
            className="absolute top-0 left-0 w-full h-full"
          />
        </section>
        <button className="mt-10">
          <img src={nextBtn} alt="next button" />
        </button>
      </div>
    </>
  );
};

export default Product;
