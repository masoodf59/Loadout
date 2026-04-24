import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { DummyUser, NotFound, PostFallBackImg } from "@components/Global/Icon";
import BlogsCard from "@components/BlogsCard/BlogsCard";
import { GetBlogs } from "@src/api/Services/BlogsServices";
import { getImage } from "@src/utils/GetImageUrl";
import { format } from "date-fns";
import { motion } from "framer-motion";

const BlogDetailSkeleton = () => (
  <motion.div
    className="w-full"
    initial={{ opacity: 0.4 }}
    animate={{ opacity: 1 }}
    transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }}
  >
    <div className="rounded-lg w-full h-[500px] bg-gray-200 mb-6"></div>

    <div className="h-8 w-3/4 bg-gray-200 rounded mb-4"></div>

    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
      <div className="space-y-2 w-40">
        <div className="h-3 w-full bg-gray-200 rounded"></div>
        <div className="h-3 w-2/3 bg-gray-200 rounded"></div>
      </div>
    </div>

    <div className="space-y-3">
      <div className="h-4 bg-gray-200 rounded w-full"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      <div className="h-4 bg-gray-200 rounded w-4/6"></div>
      <div className="h-4 bg-gray-200 rounded w-full"></div>
    </div>
  </motion.div>
);

const RelatedBlogSkeleton = () => (
  <motion.div
    className="rounded-lg shadow-md  p-5 bg-gray-100"
    initial={{ opacity: 0.4 }}
    animate={{ opacity: 1 }}
    transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }}
  >
    <div className="w-full h-40 bg-gray-200 rounded mb-3"></div>
    <div className="h-4 w-3/4 bg-gray-200 rounded mb-2"></div>
    <div className="h-4 w-full bg-gray-200 rounded mb-1"></div>
    <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
  </motion.div>
);

const SingleBlogPage = () => {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(1);

  const { id } = useParams();
  const blogId = parseInt(id || "0", 10);
  const blog = blogs.find((b) => b.id === blogId);
  const relatedBlogs = blogs.filter((b) => b.id !== blogId);

  const GetAllBlogs = async () => {
    try {
      const resp = await GetBlogs({ sort: "updated_at:desc" });
      if (resp?.success === true) {
        setBlogs(resp?.payload?.records || []);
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

  useEffect(() => {
    const updateVisibleCount = () => {
      const width = window.innerWidth;

      if (width >= 1536)
        setVisibleCount(5); // 2xl
      else if (width >= 1280)
        setVisibleCount(5); // xl
      else if (width >= 1024)
        setVisibleCount(3); // lg
      else if (width >= 768)
        setVisibleCount(2); // md
      else if (width >= 492)
        setVisibleCount(2); // md
      else setVisibleCount(1); // sm and below
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  return (
    <div className="py-3">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 2xl:max-w-[75%] mx-auto w-[97%]">
        <div className="lg:col-span-12">
          <nav className="text-sm text-gray-500 mb-8">
            <Link to="/" className="hover:text-black">
              Home
            </Link>{" "}
            &gt;{" "}
            <Link to="/blogs" className="hover:text-black">
              Blogs
            </Link>{" "}
            &gt;{" "}
            <span className="text-black font-semibold">
              {loading ? "Loading..." : blog?.title}
            </span>
          </nav>

          {loading ? (
            <BlogDetailSkeleton />
          ) : !blog ? (
            <div className="p-6">Blog not found</div>
          ) : (
            <>
              <img
                src={getImage(blog?.image, PostFallBackImg)}
                alt={blog?.title}
                className="rounded-lg w-full lg:h-[600px] md:h-[500px] sm:h-[400px] h-[300px] object-cover mb-6"
              />

              <p className="lg:text-4xl md:text-3xl text-2xl font-bold text-[#252525] mb-5">
                {blog?.title}
              </p>

              <div className="flex items-center gap-3 text-gray-600 mb-5">
                <img
                  src={getImage(blog?.author?.image, DummyUser)}
                  alt={blog?.author?.username || "Author"}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div className="text-[16px]">
                  <p className="font-bold font-inter text-[#252525]">
                    {blog?.author?.username || "Author"}
                  </p>
                  <p className="text-sm">
                    {blog?.created_at
                      ? format(new Date(blog?.created_at), "MMMM dd, yyyy")
                      : "N/A"}
                  </p>
                </div>
              </div>

              <div
                className="myBlog"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />
            </>
          )}
        </div>
      </div>

      <div className="px-2.5 pt-15 pb-19 container">
        <h2 className="font-bold text-2xl lg:mb-0 mb-2.5 text-center">
          Related Blogs
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 grid-cols-1920 2xl:grid-cols-6 gap-4">
            {Array.from({ length: visibleCount }).map((_, i) => (
              <RelatedBlogSkeleton key={i} />
            ))}
          </div>
        ) : relatedBlogs.length === 0 ? (
          <div className="flex flex-col justify-center items-center my-10">
            <img src={NotFound} alt="" />
            <p className="text-lg text-center text-gray-800 font-medium">
              Blogs Not Found
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 grid-cols-1920 2xl:grid-cols-6 gap-4">
            {relatedBlogs?.slice(0, visibleCount)?.map((item) => (
              <BlogsCard
                key={item.id}
                item={item}
                link={`/singleblogpage/${item.id}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SingleBlogPage;
