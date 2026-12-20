
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { dispatch } = useContext(CartContext);

  const handleAddToCart = () => {
    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    });
  };

  return (
    <div className="border rounded-lg p-4 shadow-md">

      <Link to={`/product/${product.id}`}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-48 object-contain"
        />

        <h2 className="text-lg font-bold mt-3 hover:text-blue-600">
          {product.title}
        </h2>
      </Link>

      <p className="text-gray-600">
        ${product.price}
      </p>

      <button
        onClick={handleAddToCart}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-3 hover:bg-blue-700"
      >
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
