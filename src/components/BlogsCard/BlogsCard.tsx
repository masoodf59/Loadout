import { Link } from "react-router-dom";
import { arrowRight, PostFallBackImg } from "../Global/Icon";
import { getImage } from "@src/utils/GetImageUrl";

type BlogCardProps = {
  item: {
    id: number;
    image: string;
    title: string;
    content: string;
    arrow?: string;
  };
  onClick?: () => void;
  link: string;
};

const BlogsCard: React.FC<BlogCardProps> = ({ item, link, onClick }) => {
  return (
    <Link to={link} onClick={onClick}>
      <div className="rounded-10 overflow-hidden p-3 bg-white border min-h-90 border-[var(--color-border-black-10)] transition-all cursor-pointer hover:shadow-lg">
        <div className="relative">
          <img
            src={getImage(item.image, PostFallBackImg)}
            className="w-full h-[240px] object-cover mb-1 rounded-10"
            alt={item.title}
          />
        </div>

        <div className="p-3">
          <div className="mb-0.5">
            <p className="!font-semibold font-khula text-[#252525] !text-[18px]">
              {item.title.length > 30
                ? item.title.substring(0, 30) + "..."
                : item.title}
            </p>
          </div>

          <div className="flex items-center gap-1 text-[#4D4D4D] hover:text-gray-800 text-[14px] justify-start mt-4">
            <p className="font-semibold ">Read More</p>
            <img src={arrowRight} alt="arrow" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BlogsCard;
