
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="bg-[#fffaf7] text-[#30221f] border-b border-[#eadbd3]">
      <div className="bg-[#392622] text-white text-center py-2 text-xs tracking-[2px]">
        DISCOVER YOUR BEAUTY • EXPLORE OUR MAKEUP COLLECTION
      </div>

      <div className="container mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-5">
        <Link to="/" className="text-center">
          <h1 className="text-3xl md:text-4xl font-serif tracking-[5px]">
            ÉLORA
          </h1>
          <p className="text-[10px] tracking-[5px] mt-1 text-[#a47768]">
            BEAUTY
          </p>
        </Link>

        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 text-sm tracking-wider">
          <Link to="/" className="hover:text-[#b47d70] transition">
            HOME
          </Link>

          <Link to="/products" className="hover:text-[#b47d70] transition">
            SHOP
          </Link>

          <Link to="/cart" className="hover:text-[#b47d70] transition">
            BAG ({totalItems})
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
