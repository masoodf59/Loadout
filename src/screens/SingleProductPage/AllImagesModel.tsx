import ModalStructure from "@components/ModalStructure/ModalStructure";

interface CommentProps {
  isVisible: boolean;
  onClose: () => void;
  data?: any;
}

const AllImagesModal: React.FC<CommentProps> = ({
  isVisible,
  onClose,
  data,
}) => {
  const ImageUrl = import.meta.env.VITE_IMAGE_URL;

  return (
    <ModalStructure
      isVisible={isVisible}
      onClose={onClose}
      modalClassName="w-full !h-full !p-0"
      showCrossIcon={true}
    >
      <div className="flex flex-col justify-center items-center gap-2">
        {data?.map((val: any) => {
          return (
            <>
              <img
                src={ImageUrl + val?.image_url}
                style={{ borderRadius: "10px" }}
                alt=""
              />
            </>
          );
        })}
      </div>
    </ModalStructure>
  );
};

export default AllImagesModal;
