// import { getImage } from "@src/utils/GetImageUrl";
// import dummyImage from "../../../assets/Images/userDummy.png";

// interface PhotoProps {
//   photosData: string[];
//   loading?: boolean;
//   error?: boolean;
// }
// const Photos: React.FC<PhotoProps> = ({ photosData, loading, error }) => {
//   return (
//     <div className="bg-wrapper mb-5">
//       <h5 className="!text-lg md:!text-xl font-bold mb-5">
//         Photos (1-{photosData?.length}):
//       </h5>
//       <div className="flex gap-1.5 justify-center sm:justify-start flex-wrap">
//         {photosData?.map((photo) => (
//           <img
//             src={getImage(photo, dummyImage)}
//             alt="photo"
//             className="w-full max-w-[120px] h-[80px] rounded-[10px]"
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Photos;
import { getImage } from "@src/utils/GetImageUrl";
import dummyImage from "../../../assets/Images/userDummy.png";
import Skeleton from "react-loading-skeleton";

interface PhotoProps {
  photosData: string[];
  loading?: boolean;
  error?: boolean;
}

const Photos: React.FC<PhotoProps> = ({ photosData, loading, error }) => {
  const startIndex = photosData?.length > 0 ? 1 : 0;
  const endIndex = photosData?.length || 0;

  if (loading) {
    return (
      <div className="bg-wrapper mb-5">
        <h5 className="!text-lg md:!text-xl font-bold mb-5">
          Photos (loading…)
        </h5>
        <div className="flex gap-1.5 flex-wrap">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton
              key={index}
              borderRadius={10}
              height={56}
              width={56}
              baseColor="#f0f0f0"
              highlightColor="#e0e0e0"
            />
          ))}
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="bg-wrapper mb-5">
        <h5 className="!text-lg md:!text-xl font-bold mb-5">Photos:</h5>
        <h5 className="!text-base  font-medium mb-2 !text-red-600">
          Failed to load photos
        </h5>
      </div>
    );
  }

  // Show "no data" state
  if (!photosData || photosData.length === 0) {
    return (
      <div className="bg-wrapper mb-5">
        <h5 className="!text-lg md:!text-xl font-bold mb-5">Photos:</h5>
        <h5 className="!text-lg md:!text-xl font-bold mb-2 text-gray-500">
          No photos available
        </h5>
      </div>
    );
  }

  return (
    <div className="bg-wrapper mb-5">
      <h5 className="!text-lg md:!text-xl font-bold mb-5">
        Photos ({startIndex}-{endIndex}):
      </h5>
      <div className="flex gap-1.5 justify-center sm:justify-start flex-wrap">
        {photosData.map((photo, index) => (
          <img
            key={index}
            src={getImage(photo, dummyImage)}
            alt={`photo-${index + 1}`}
            className="w-full max-w-[120px] h-[80px] rounded-[10px]"
          />
        ))}
      </div>
    </div>
  );
};

export default Photos;
