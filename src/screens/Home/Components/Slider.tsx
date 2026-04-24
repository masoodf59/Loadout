import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GetAllCategories } from "@src/api/Services/CategoryServices";
import { useCategory } from "@src/hooks/UseCategory";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { getImage } from "@src/utils/GetImageUrl";
import { PostFallBackImg } from "@src/components/Global/Icon";

const SkeletonCircle = () => {
  return (
    <motion.div
      initial={{ opacity: 0.3 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 0.8,
        repeat: Infinity,
        repeatType: "reverse",
      }}
      className="h-[110px] w-[110px] rounded-full bg-gray-100"
    ></motion.div>
  );
};

const SmoothSlider: React.FC = () => {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const { setSelectedCategory } = useCategory();
  const navigate = useNavigate();

  const GetAllFeatureImages = useCallback(async () => {
    try {
      setLoading(true);
      const resp = await GetAllCategories();
      if (resp?.success) {
        setImages(resp.payload.records);
      }
    } catch (error) {
      toast.error("Error fetching categories");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    GetAllFeatureImages();
  }, []);

  const handleCategoryClick = (category: any) => {
    setSelectedCategory(category);
    navigate("/productcategory");
  };

  return (
    <div className="w-full py-10 overflow-hidden relative px-7">
      <div className="marquee">
        <div className="marquee__group">
          {loading
            ? [...Array(8)].map((_, i) => <SkeletonCircle key={i} />)
            : images?.slice(0, 8)?.map((val: any, i: number) => (
                <div
                  key={`first-${i}`}
                  onClick={() => handleCategoryClick(val)}
                  className="cursor-pointer"
                >
                  <img
                    src={getImage(
                      "https://api.loadoutp2p.com" + val?.image,
                      PostFallBackImg,
                    )}
                    alt={`category-${i}`}
                    className="h-[110px] w-[110px] rounded-full object-cover  hover:shadow-lg"
                  />
                </div>
              ))}
        </div>
      </div>
    </div>
  );
};

export default React.memo(SmoothSlider);
