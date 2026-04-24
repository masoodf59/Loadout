import BlogsCard from "@components/BlogsCard/BlogsCard";
import Pagination from "@components/Pagination/Pagination";
import { GetBlogs } from "@src/api/Services/BlogsServices";
import { NotFound } from "@src/components/Global/Icon";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// Skeleton Loader Component
const BlogCardSkeleton = () => {
  return (
    <motion.div
      className="rounded-lg shadow-md  p-5 h-[300px] bg-gray-100"
      initial={{ opacity: 0.4 }}
      animate={{ opacity: 1 }}
      transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }}
    >
      <div className="w-full h-40 bg-gray-200 rounded-md mb-3"></div>
      <div className="h-4 w-3/4 bg-gray-200 rounded mb-2"></div>
      <div className="h-4 w-full bg-gray-200 rounded mb-1"></div>
      <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
    </motion.div>
  );
};

const Blogs = () => {
  const [blogs, setblogs] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const productsPerPage = 9;
  const totalPages = Math.ceil(blogs?.length / productsPerPage);

  const indexOfLastBlog = currentPage * productsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - productsPerPage;
  const PINNED_BLOG_ID = 7;

  const sortedBlogs = [...blogs].sort((a, b) => {
    if (a.id === PINNED_BLOG_ID) return -1;
    if (b.id === PINNED_BLOG_ID) return 1;
    return 0;
  });

  const currentBlogs = sortedBlogs.slice(indexOfFirstBlog, indexOfLastBlog);

  // const currentBlogs = blogs?.slice(indexOfFirstBlog, indexOfLastBlog);

  const GetAllBlogs = async () => {
    try {
      const resp = await GetBlogs({ sort: "updated_at:desc" });
      if (resp?.success == true) {
        setblogs(resp?.payload?.records || []);
      }
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetAllBlogs();
  }, []);

  return (
    <div className="container px-4 pb-10 lg:px-0">
      <nav className="my-8.5 text-sm text-gray-500">
        <Link to="/" className="hover:text-black">
          Home
        </Link>{" "}
        &gt;{" "}
        <span className="text-[#000]">
          <strong>Blogs</strong>
        </span>
      </nav>

      {/* Not Found */}
      {!loading && currentBlogs.length === 0 && (
        <div className="flex flex-col justify-center items-center my-10">
          <img src={NotFound} alt="" />
          <p className="text-lg text-center text-gray-800 font-medium">
            Blogs Not Found
          </p>
        </div>
      )}

      {/* Blog Cards / Skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-6 grid-cols-1920 gap-4">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <BlogCardSkeleton key={i} />
            ))
          : currentBlogs.map((item) => (
              <BlogsCard
                key={item.id}
                item={item}
                link={`/singleblogpage/${item.id}`}
              />
            ))}
      </div>

      {/* Pagination */}
      {!loading && currentBlogs?.length > 0 && (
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
