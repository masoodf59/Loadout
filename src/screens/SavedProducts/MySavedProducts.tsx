import { NotFound } from "@components/Global/Icon";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SavedProductCard from "@components/ProductCard/SavedProductCard";
import {
  GetMineProducts,
  ToggleProduct,
} from "@src/api/Services/ProductServices";
import { toast } from "sonner";

const SkeletonCard: React.FC<{ width?: string; height?: string }> = ({
  width = "100%",
  height = "350px",
}) => (
  <motion.div
    className="bg-gray-200 rounded-lg"
    style={{ width, height }}
    initial={{ opacity: 0.3 }}
    animate={{ opacity: [0.3, 0.6, 0.3] }}
    transition={{ duration: 1.2, repeat: Infinity }}
  />
);

const MySavedProducts = () => {
  const [savedListing, setSavedListing] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSavedProducts = async () => {
    try {
      const resp = await GetMineProducts("liked");
      if (resp?.success === true) {
        setSavedListing(resp?.payload?.records);
      }
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (id: any) => {
    try {
      const payload = { product_id: id };
      const resp = await ToggleProduct(payload);
      if (resp?.success) {
        toast.success("Listing status updated successfully");
        fetchSavedProducts();
      }
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    fetchSavedProducts();
  }, []);

  return (
    <div className="container px-4 pb-10 lg:px-0">
      <nav className="my-8.5 text-sm text-gray-500">
        <Link to="/" className="hover:text-black">
          Home
        </Link>{" "}
        &gt;{" "}
        <span className="text-[#000]">
          <strong>Saved Listings</strong>
        </span>
      </nav>

      <div className="">
        <div className="w-full flex lg:flex-row flex-col justify-between items-center mb-4">
          <p className="lg:text-4xl md:text-3xl text-2xl font-bold w-full ">
            Saved Listings
          </p>
        </div>
        <div>
          {loading ? (
            <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 grid-cols-1920 2xl:grid-cols-6  gap-3">
              {Array.from({ length: 8 }).map((_, idx) => (
                <SkeletonCard key={idx} />
              ))}
            </div>
          ) : savedListing?.length > 0 ? (
            <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 grid-cols-1920 2xl:grid-cols-6  gap-3">
              {savedListing.map((item: any) => (
                <SavedProductCard
                  key={item.id}
                  item={item}
                  handleUpdateStatus={(id: number | undefined) =>
                    handleToggleStatus(id)
                  }
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col justify-center items-center my-10">
              <img src={NotFound} alt="" />
              <p className="text-lg text-center text-gray-800 font-medium">
                Listings Not Found
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MySavedProducts;
