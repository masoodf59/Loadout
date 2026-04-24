import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { DummyUser, PostFallBackImg } from "@components/Global/Icon";
import { DeleteBlogs, GetBlogs } from "@src/api/Services/BlogsServices";
import { getImage } from "@src/utils/GetImageUrl";
import { format } from "date-fns";
import CommonButton from "@src/components/Buttons/CommonButton";
import { toast } from "sonner";

const BlogDetailPage = () => {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  const blogId = parseInt(id || "0", 10);
  const blog = blogs.find((b) => b.id === blogId);

  const GetAllBlogs = async () => {
    try {
      setLoading(true);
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
  const DeleteSingleBlog = async () => {
    try {
      setLoading(true);
      const resp = await DeleteBlogs(id);
      if (resp?.success === true) {
        toast.success(resp.message);
        navigate("/admin/blogs");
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

  if (!blog) return <div className="p-6">Blog not found</div>;

  return (
    <div className="flex flex-col md:py-10 py-6 md:px-20 px-2.5">
      <div className="grid gap-8">
        <div className="flex justify-between flex-wrap gap-3 items-center mb-4">
          <nav className="text-sm text-gray-500">
            <Link to="/admin/dashboard">Home</Link> &gt;{" "}
            <Link to="/admin/blogs">Blogs</Link> &gt;{" "}
            <span className="text-black font-semibold">{blog?.title}</span>
          </nav>

          <div className="flex gap-2 items-center">
            <CommonButton
              label={loading ? "Updating..." : "Update"}
              buttonContainerStyle="bg-[#FDC700] lg:h-[48px] hover:shadow-md  hover:text-white"
              buttonTextStyle="text-sm font-bold"
              disabled={loading}
              onClick={() =>
                navigate("/admin/blogs-form", { state: { blogData: blog } })
              }
            />
            <CommonButton
              label={loading ? "Deleting..." : "Delete"}
              buttonContainerStyle="bg-red-600 lg:h-[48px] hover:shadow-md hover:text-white"
              buttonTextStyle="text-sm font-bold"
              disabled={loading}
              onClick={DeleteSingleBlog}
            />
          </div>
        </div>

        <div>
          <img
            src={getImage(blog?.image, PostFallBackImg)}
            alt={blog?.title}
            className="rounded-sm w-full object-cover mb-6 h-140"
          />
        </div>

        <div className="flex justify-between">
          <h3 className=" font-khula font-bold text-[#252525] mb-5">
            {blog?.title}
          </h3>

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
        </div>

        <div
          className="prose max-w-none text-[#252525]"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      </div>
    </div>
  );
};

export default BlogDetailPage;
