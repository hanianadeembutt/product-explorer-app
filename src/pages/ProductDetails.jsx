
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://makeup-api.herokuapp.com/api/v1/products/${id}.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Product not found");
        }
        return response.json();
      })
      .then((data) => {
        setProduct({
          id: data.id,
          title: data.name,
          description: data.description || "No description available.",
          price: Number(data.price) || 0,
          rating: data.rating || 0,
          thumbnail: data.image_link,
          category: data.product_type || "Makeup",
          brand: data.brand || "Unknown Brand",
        });
        setLoading(false);
      })
      .catch(() => {
        setError("Product details load nahi ho sake!");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <h2 className="text-center mt-10">Loading...</h2>;
  }

  if (error || !product) {
    return <p className="text-center text-red-500 mt-10">
      {error || "Product not found"}
    </p>;
  }

  return (
    <div className="container mx-auto p-6">
      <Link to="/products" className="text-blue-600 underline">
        ← Back to Products
      </Link>

      <div className="max-w-4xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 border rounded-lg p-6 shadow-md">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-80 object-contain"
        />

        <div>
          <h1 className="text-3xl font-bold">{product.title}</h1>

          <p className="text-gray-600 mt-4">
            {product.description}
          </p>

          <p className="text-2xl font-bold text-pink-600 mt-4">
            ${product.price.toFixed(2)}
          </p>

          <p className="mt-2">Category: {product.category}</p>
          <p className="mt-2">Rating: ⭐ {product.rating}</p>
          <p className="mt-2">Brand: {product.brand}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
