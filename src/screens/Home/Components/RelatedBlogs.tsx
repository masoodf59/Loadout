import CommonButton from "@components/Buttons/CommonButton";
import BlogsCard from "@components/BlogsCard/BlogsCard";
import { useNavigate } from "react-router-dom";
import { GetBlogs } from "@src/api/Services/BlogsServices";
import React, { useCallback, useEffect, useState } from "react";
import { NotFound } from "@components/Global/Icon";
import { motion } from "framer-motion";

const BlogSkeleton = () => (
  <motion.div
    initial={{ opacity: 0.4 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
    className="rounded-xl overflow-hidden shadow-md bg-gray-200"
  >
    <div className="h-40 w-full bg-gray-200"></div>

    <div className="p-4 space-y-3">
      <div className="h-4 w-3/4 bg-gray-100 rounded"></div>
      <div className="h-4 w-1/2 bg-gray-100 rounded"></div>
      <div className="h-4 w-full bg-gray-100 rounded"></div>
    </div>
  </motion.div>
);

const RelatedBlogs = () => {
  const navigate = useNavigate();
  const [blogs, setblogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [visibleCount, setVisibleCount] = useState(1);

  const handleBlogs = () => {
    navigate("/blogs");
    window.scrollTo(0, 0);
  };

  const GetAllBlogs = useCallback(async () => {
    try {
      setLoading(true);
      const resp = await GetBlogs({ sort: "updated_at:desc" });
      if (resp?.success == true) {
        setblogs(resp?.payload?.records || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const PINNED_BLOG_ID = 7;

  const sortedBlogs = [...blogs].sort((a, b) => {
    if (a.id === PINNED_BLOG_ID) return -1;
    if (b.id === PINNED_BLOG_ID) return 1;
    return 0;
  });

  useEffect(() => {
    GetAllBlogs();
  }, []);

  useEffect(() => {
    const updateVisibleCount = () => {
      const width = window.innerWidth;

      if (width >= 1536)
        setVisibleCount(4); // 2xl
      else if (width >= 1280)
        setVisibleCount(4); // xl
      else if (width >= 1024)
        setVisibleCount(3); // lg
      else if (width >= 768)
        setVisibleCount(3); // md
      else if (width >= 492)
        setVisibleCount(2); // md
      else setVisibleCount(1); // sm and below
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  return (
    <div className="px-2.5 py-10">
      <p className="font-bold lg:text-4xl md:text-3xl text-2xl font-bold lg:mb-6 mb-2.5 text-center">
        Our Blogs
      </p>

      {!loading && sortedBlogs?.length === 0 ? (
        <>
          <div className="flex flex-col justify-center items-center my-10">
            <img src={NotFound} alt="" />
            <p className="text-lg text-center text-gray-800 font-medium">
              Blogs Not Found
            </p>
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
            {loading
              ? [...Array(visibleCount)].map((_, i) => <BlogSkeleton key={i} />)
              : sortedBlogs
                  .slice(0, visibleCount)
                  .map((item) => (
                    <BlogsCard
                      key={item.id}
                      item={item}
                      link={`/singleblogpage/${item.id}`}
                    />
                  ))}
          </div>

          {!loading && sortedBlogs?.length > 0 && (
            <div className="flex justify-center mt-5">
              <CommonButton
                label="All Blogs"
                onClick={() => handleBlogs()}
                buttonContainerStyle="w-fit text-black items-center font-medium bg-primary border border-[#252525] lg:!p-3 p-2 lg:!px-14 mt-5"
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default React.memo(RelatedBlogs);
