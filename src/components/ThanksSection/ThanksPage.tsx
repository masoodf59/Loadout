import { useNavigate } from "react-router-dom";
import { IoArrowBackSharp } from "react-icons/io5";

export default function ThanksPageSection() {
  const navigate = useNavigate();
  return (
    <>
      <div className="flex flex-col justify-center items-center mb-10">
        <p className="text-9xl font-medium pt-20">Thank You!</p>
        <button
          className="px-5 py-4 mt-10 rounded-lg bg-green-700 text-white cursor-pointer flex items-center gap-2 hover:shadow-xl hover:bg-green-800"
          onClick={() => navigate("/")}
        >
          <IoArrowBackSharp className="text-xl" /> Back To Home
        </button>
      </div>
    </>
  );
}
