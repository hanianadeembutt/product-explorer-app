
import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";
import useDebounce from "../hooks/useDebounce";

function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    fetch("https://makeup-api.herokuapp.com/api/v1/products.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("API request failed");
        }
        return response.json();
      })
      .then((data) => {
      const makeupProducts = data
  .filter((item) => item.name && item.image_link)
  .slice(0, 50)
  .map((item) => ({
            id: item.id,
            title: item.name,
            description: item.description || "No description available.",
            price: Number(item.price) || 0,
            rating: item.rating || 0,
            thumbnail: item.image_link,
            category: item.product_type || "makeup",
            brand: item.brand || "Unknown Brand",
          }));

        setProducts(makeupProducts);
        setLoading(false);
      })
      .catch(() => {
        setError("Makeup products load nahi ho sake!");
        setLoading(false);
      });
  }, []);

  const categories = [
    "all",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return <h2 className="text-center mt-10">Loading Makeup Products...</h2>;
  }

  if (error) {
    return <p className="text-center text-red-500 mt-10">{error}</p>;
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-center">
        Makeup Collection
      </h1>

      <SearchBar search={search} setSearch={setSearch} />

      <div className="flex justify-center my-4">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-300 rounded-lg p-3"
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item === "all" ? "All Makeup" : item}
            </option>
          ))}
        </select>
      </div>

      <p className="text-center mb-4">
        Showing {filteredProducts.length} makeup products
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;
