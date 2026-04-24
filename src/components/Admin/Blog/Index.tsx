import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BlogsCard from "@components/BlogsCard/BlogsCard";
import Pagination from "@components/Pagination/Pagination";
import { GetBlogs } from "@src/api/Services/BlogsServices";
import { NotFound } from "@src/components/Global/Icon";
import { motion } from "framer-motion";

const Blogs = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 9;
  const totalPages = Math.ceil(blogs?.length / productsPerPage);
  const indexOfLastBlog = currentPage * productsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - productsPerPage;
  const currentBlogs = blogs?.slice(indexOfFirstBlog, indexOfLastBlog);

  const GetAllBlogs = async () => {
    try {
      const resp = await GetBlogs({ sort: "updated_at:desc" });
      if (resp?.success === true) {
        setBlogs(resp?.payload?.records || []);
      } else {
        setBlogs([]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetAllBlogs();
  }, []);

  return (
    <div className="container px-4 pb-10 lg:px-0">
      <div className="flex justify-between items-center mb-6">
        <h4>Blogs</h4>
        <button
          onClick={() => navigate("/admin/blogs-form")}
          className="bg-[#8B6A3A] text-white px-5 py-3 text-md font-medium rounded-sm hover:bg-brown-800 transition cursor-pointer"
        >
          Create New Blog
        </button>
      </div>

      {/* ---------------------- Skeleton Loader ---------------------- */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {Array.from({ length: 9 }).map((_, index) => (
            <motion.div
              key={index}
              className="bg-white border border-gray-100 rounded-lg p-5"
              initial={{ opacity: 0.4 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            >
              <div className="w-full h-40 bg-gray-200 rounded-md mb-4"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3 mt-2"></div>
            </motion.div>
          ))}
        </div>
      )}

      {/* ---------------------- No Blogs Found ---------------------- */}
      {!loading && currentBlogs.length === 0 && (
        <div className="flex flex-col justify-center items-center h-[50vh]">
          <img src={NotFound} alt="" />
          <p className="text-lg text-center text-gray-800 font-medium">
            Blogs Not Found
          </p>
        </div>
      )}

      {/* ---------------------- Blog Cards ---------------------- */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {currentBlogs.map((item) => (
            <BlogsCard
              key={item.id}
              item={item}
              link={`/admin/blog-detail/${item.id}`}
            />
          ))}
        </div>
      )}

      {/* ---------------------- Pagination ---------------------- */}
      {!loading && blogs.length > 0 && (
        <div className="mt-8">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </div>
      )}
    </div>
  );
};

export default Blogs;
