import { getImage } from "@src/utils/GetImageUrl";

export default function ShowImageSection({ image }: any) {
  return (
    <>
      <img
        src={getImage(image)}
        style={{ width: "500px", height: "350px", objectFit: "cover" }}
        alt=""
      />
    </>
  );
}
