import { IoBan } from "react-icons/io5";

export default function BanSection() {
  return (
    <>
      <div className="lg:w-[30%] md:w-[60%] sm:w-[75%] w-[90%] mx-auto bg-red-100 h-[50vh] shadow-xl rounded-lg mt-[6rem]">
        <div className="flex flex-col justify-center items-center h-[40vh]">
          <IoBan size={40} color="red" />
          <h4>Your account is banned</h4>
        </div>
      </div>
    </>
  );
}
