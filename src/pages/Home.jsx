
import { Link } from "react-router-dom";

function Home() {
  const categories = [
    {
      name: "Face Makeup",
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700",
    },
    {
      name: "Lip Collection",
      image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=700",
    },
    {
      name: "Beauty Essentials",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700",
    },
  ];

  const featured = [
    {
      name: "Luxury Lip Collection",
      image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=700",
    },
    {
      name: "Beauty Essentials",
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700",
    },
    {
      name: "Makeup Must-Haves",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700",
    },
  ];

  return (
    <main className="bg-[#fffaf7] text-[#30221f]">

      {/* HERO SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[550px] bg-[#f8e9e3]">

        <div className="flex flex-col justify-center px-8 md:px-16 py-16">
          <p className="uppercase tracking-[5px] text-sm text-[#a47768] mb-5">
            Discover Your Beauty
          </p>

          <h1 className="text-5xl md:text-7xl font-serif leading-tight">
            Beauty Begins
            <br />
            With <span className="italic text-[#b47d70]">You.</span>
          </h1>

          <p className="text-gray-600 mt-6 leading-7 max-w-md">
            Experience luxury beauty with our exclusive collection
            of makeup essentials, designed to make every moment beautiful.
          </p>

          <Link
            to="/products"
            className="bg-[#392622] text-white px-9 py-4 mt-8 w-fit tracking-widest text-sm hover:bg-[#a47768] transition"
          >
            SHOP NOW
          </Link>
        </div>

        <div className="min-h-[350px] md:min-h-full">
          <img
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200"
            alt="Luxury makeup collection"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="py-16 px-6 md:px-16 text-center">

        <p className="text-[#a47768] tracking-[4px] text-xs">
          EXPLORE OUR COLLECTION
        </p>

        <h2 className="text-4xl font-serif mt-3">
          Shop by Category
        </h2>

        <p className="text-gray-500 mt-3">
          Find your favourite beauty essentials.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-10">
          {categories.map((item) => (
            <Link
              to="/products"
              key={item.name}
              className="group"
            >
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="w-full h-72 object-cover group-hover:opacity-80 transition duration-300"
              />

              <h3 className="text-2xl font-serif mt-5">
                {item.name}
              </h3>

              <p className="text-xs tracking-widest text-[#a47768] mt-2">
                EXPLORE NOW
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED BEAUTY */}
      <section className="py-16 px-6 md:px-16 bg-[#f8e9e3] text-center">

        <p className="text-xs tracking-[4px] text-[#a47768]">
          OUR FAVOURITES
        </p>

        <h2 className="text-4xl font-serif mt-3">
          Featured Beauty
        </h2>

        <p className="text-gray-600 mt-3">
          Discover the essentials everyone loves.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-10">
          {featured.map((item) => (
            <Link
              to="/products"
              key={item.name}
              className="bg-white p-4 group"
            >
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="w-full h-64 object-cover group-hover:opacity-80 transition duration-300"
              />

              <h3 className="font-serif text-xl mt-4">
                {item.name}
              </h3>

              <p className="text-sm text-[#a47768] mt-2">
                EXPLORE COLLECTION
              </p>
            </Link>
          ))}
        </div>

        <Link
          to="/products"
          className="inline-block mt-10 bg-[#392622] text-white px-10 py-4 text-sm tracking-widest hover:bg-[#a47768] transition"
        >
          VIEW ALL PRODUCTS
        </Link>
      </section>

      {/* BRAND MESSAGE */}
      <section className="bg-[#392622] text-white text-center py-16 px-6">

        <p className="tracking-[4px] text-xs text-[#e4b9a9]">
          ÉLORA BEAUTY
        </p>

        <h2 className="text-3xl md:text-4xl font-serif mt-4">
          Feel Beautiful. Be Confident.
        </h2>

        <p className="text-sm text-gray-300 mt-4">
          Your beauty, your style, your confidence.
        </p>

        <Link
          to="/products"
          className="inline-block mt-7 border border-white px-8 py-3 text-xs tracking-widest hover:bg-white hover:text-[#392622] transition"
        >
          EXPLORE NOW
        </Link>

      </section>

    </main>
  );
}

export default Home;
