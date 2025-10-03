import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../../components/product-card";
import Hero from "../../components/hero";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://68a5b0d72a3deed2960e7566.mockapi.io/todo/products")
      .then((res) => {
        console.log(" API data:", res.data);
        setProducts(res.data);
      })
      .catch((err) => {
        console.error(" API error:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="container mx-auto p-6">
      <Hero />

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 mt-6">
          {Array(10)
            .fill()
            .map((_, i) => (
              <div
                key={i}
                className="border border-gray-200 rounded-2xl p-4 shadow-sm"
              >
                <Skeleton height={180} />
                <div className="mt-3 space-y-2">
                  <Skeleton height={20} width="80%" />
                  <Skeleton height={20} width="60%" />
                  <Skeleton height={36} width="100%" />
                </div>
              </div>
            ))}
        </div>
      ) : (
        <div className="grid gap-25 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 mt-6">
          {products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
