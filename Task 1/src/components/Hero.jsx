import Product from "./Product";
import ProductDetails from "./ProductDetails";
import AsideLeft from "./AsideLeft";
import AsideRight from "./AsideRight";

const Hero = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 p-2">
      <Product />
      <ProductDetails />
      <div className="grid grid-cols-1 md:grid-cols-2 p-2 col-span-2">
        <AsideLeft />
        <AsideRight />
      </div>
    </div>
  );
};

export default Hero;
