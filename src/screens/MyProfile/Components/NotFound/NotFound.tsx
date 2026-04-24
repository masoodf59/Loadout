import CommonButton from "@components/Buttons/CommonButton";
import { useNavigate } from "react-router-dom";

const NotFound: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-2">
      <h2 className="sm:text-4xl text-3xl font-bold text-neutral-800 font-family-nunito">
        Page Not Found
      </h2>
      <p className="sm:text-lg text-sm mx-2 max-w-md text-center text-neutral-500 font-family-nunito">
        We're sorry, the page you requested could not be found please go back to
        the homepage
      </p>
      <CommonButton
        onClick={() => navigate(-1)}
        label="GO BACK"
        buttonContainerStyle="my-1 sm:my-8 font-family-nunito sm:text-base text-xs bg-[var(--color-bg-yellow)] font-bold"
      />
    </div>
  );
};

export default NotFound;
