import { useState, useRef, useEffect, useMemo } from "react";
import { CreateBlog, UpdateBlog } from "@src/api/Services/BlogsServices";
import CommonButton from "@src/components/Buttons/CommonButton";
import JoditEditor from "jodit-react";
import { toast } from "sonner";
import { useLocation, useNavigate } from "react-router-dom";
import { IoArrowBackSharp } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { getImage } from "@src/utils/GetImageUrl";

const BlogsForm: React.FC = () => {
  const editor = useRef(null);
  const { state } = useLocation();
  const blogData = state?.blogData;
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState(blogData?.title || "");
  const [content, setContent] = useState(blogData?.content || "");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");

  useEffect(() => {
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setPreview(previewUrl);

      return () => URL.revokeObjectURL(previewUrl);
    } else if (blogData?.image) {
      setPreview(getImage(blogData.image));
    } else {
      setPreview("");
    }
  }, [file, blogData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !content) {
      toast.error("Please fill all required fields");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (file) formData.append("file", file);

    try {
      setLoading(true);
      let res;

      if (blogData) {
        res = await UpdateBlog(blogData.id, formData);
        if (res?.success === true) {
          toast.success("Blog updated successfully!");
          navigate(-1);
        } else {
          toast.error("Failed to update blog.");
        }
      } else {
        res = await CreateBlog(formData);
        if (res?.success === true) {
          toast.success("Blog created successfully!");
          navigate(-1);
        } else {
          toast.error("Failed to create blog.");
        }
      }
    } catch (error) {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const placeholder = "Start typing..";
  const config = useMemo(
    () => ({
      readonly: false,
      placeholder,
      style: { height: 600 },
    }),
    [placeholder],
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-50 p-5 rounded-lg shadow mb-8 space-y-4"
    >
      {/* Header */}
      <div className="flex gap-2 items-center">
        <IoArrowBackSharp
          size={20}
          className="text-gray-900 cursor-pointer"
          onClick={() => navigate(-1)}
        />
        <p className="text-gray-900 font-semibold lg:text-2xl md:text-xl text-lg whitespace-nowrap">
          {blogData ? "Update Blog" : "Create Blog"}
        </p>
      </div>

      {/* Title */}
      <div>
        <label className="block text-sm font-medium mb-1">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-gray-300 w-full p-2 rounded"
          placeholder="Enter blog title"
        />
      </div>

      {/* Content */}
      <div>
        <label className="block text-sm font-medium mb-1">Content</label>
        <JoditEditor
          ref={editor}
          value={content}
          config={config}
          tabIndex={1}
          onBlur={(newContent) => setContent(newContent)}
        />
      </div>

      {/* Image Upload */}
      <div>
        <label className="block text-sm font-medium mb-1">Image</label>

        {preview && (
          <div className="relative w-fit mb-2">
            <img
              src={preview}
              alt="Preview"
              className="w-32 h-32 object-cover rounded"
            />
            <div
              className="h-5 w-5 bg-red-800 rounded-full absolute flex items-center justify-center -top-2 -right-2 cursor-pointer"
              onClick={() => {
                setFile(null);
                setPreview("");
              }}
            >
              <RxCross2 size={16} className="text-white" />
            </div>
          </div>
        )}

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="border border-gray-300 w-full p-2 rounded"
        />
      </div>

      {/* Submit Button */}
      <CommonButton
        label={
          loading ? "Submitting..." : blogData ? "Update Blog" : "Submit Blog"
        }
        type="submit"
        buttonContainerStyle="bg-[#FDC700] h-[48px]"
        buttonTextStyle="text-sm font-bold"
        disabled={loading}
      />
    </form>
  );
};

export default BlogsForm;
