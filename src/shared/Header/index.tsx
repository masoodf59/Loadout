import React, { useEffect, useMemo, useState } from "react";
import { IoIosMenu } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { BsFillPlusSquareFill } from "react-icons/bs";
import CommonButton from "@components/Buttons/CommonButton";
import CustomModal from "@components/Admin/CustomModal";
import AddNewTicket from "@components/Admin/AddNewTicket";
import ProfileIcon from "@assets/Images/userDummy.png";
import NotificationIcon from "@assets/Admin/Icons/notification.svg";
import { toast } from "sonner";
import { getImage } from "@src/utils/GetImageUrl";
import Skeleton from "react-loading-skeleton";
import useUserStore from "@src/components/Store/UseAuthStore";
import { LiaHandPointRight } from "react-icons/lia";
import { BiSolidHandRight } from "react-icons/bi";
interface HeaderProps {
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Header: React.FC<HeaderProps> = ({ setIsSidebarOpen }) => {
  const navigate = useNavigate();
  const [showTicketModal, setShowTicketModal] = useState(false);
  const user = useUserStore((state) => state.user);
  const settingModule = useMemo(
    () => user?.permissions?.filter((val: any) => val?.module === "settings"),
    [user],
  );
  const ticketModule = useMemo(
    () =>
      user?.permissions?.filter(
        (val: any) => val?.module === "support tickets",
      ),
    [user],
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadUser = async () => {
    try {
      setLoading(true);
      setError(false);
      await new Promise((res) => setTimeout(res, 500));

      if (!user || Object.keys(user).length === 0) {
        setError(true);
      }
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleSettingNavigate = () => {
    if (settingModule[0]?.isAllow == false) {
      return;
    } else {
      navigate("/admin/settings");
    }
  };
  useEffect(() => {
    loadUser();
  }, [user]);

  return (
    <header className="min-h-[90px] p-3 bg-white fixed left-0 lg:left-[280px] right-0 top-0 z-30 flex justify-between items-center gap-1 flex-wrap sm:flex-nowrap">
      <div className="font-normal text-sm lg:text-base font-roboto">
        <div
          className="flex items-center justify-start gap-2 cursor-pointer"
          onClick={() => setIsSidebarOpen(true)}
        >
          <div className="lg:hidden block mb-1">
            <IoIosMenu size={26} />
          </div>
          <h1 className="font-khula flex items-center gap-2 xl:!text-3xl lg:!text-[24px] !text-black md:!text-xl !text-lg font-bold">
            See <BiSolidHandRight className="text-yellow-400" /> what’s up to
            date
          </h1>
        </div>
        <p className="hidden lg:block">
          Take an overview of what and who is selling the most
        </p>
      </div>
      <div className="flex items-center gap-1">
        {ticketModule?.length > 0 && ticketModule[0]?.isAllow === true && (
          <CommonButton
            onClick={() => setShowTicketModal(true)}
            label="Add New Ticket"
            left_icon={<BsFillPlusSquareFill size={16} color="white" />}
            buttonTextStyle="lg:text-sm text-xs"
            buttonContainerStyle="!px-2 lg:!w-[156px] bg-[#8B6A3A] justify-center rounded-md text-sm font-roboto text-white items-center font-semibold"
          />
        )}
        <div
          onClick={() => navigate("/admin/notifications")}
          className="cursor-pointer bg-[#F5F5F5] rounded-full shrink-0 w-10 h-10 lg:w-12 lg:h-12 flex justify-center items-center"
        >
          <img src={NotificationIcon} alt="notification" className="w-5 h-5" />
        </div>
        {loading ? (
          <div
            className="cursor-pointer flex items-center gap-1 lg:mr-2"
            onClick={() => handleSettingNavigate()}
          >
            <Skeleton
              circle
              height={48}
              width={48}
              baseColor="#f0f0f0"
              highlightColor="#e0e0e0"
            />
            <div className="font-roboto text-start text-[#444444] font-normal text-sm lg:block hidden">
              <Skeleton width={50} height={14} />
              <Skeleton width={60} height={10} />
            </div>
          </div>
        ) : error ? (
          <p className="text-xs">Failed to Load</p>
        ) : (
          <div
            className="cursor-pointer flex items-center gap-1 lg:mr-2"
            onClick={() => handleSettingNavigate()}
          >
            <img
              src={getImage(user?.image, ProfileIcon)}
              alt="profile"
              className="object-fit shrink-0 w-9 h-9 lg:w-12 lg:h-12 rounded-full"
            />
            <div className="font-roboto text-start text-[#444444] font-normal text-sm lg:block hidden">
              <h6 className="text-base font-bold text-black">
                {user?.username}
              </h6>
              <p>{user?.email}</p>
            </div>
          </div>
        )}
      </div>
      <CustomModal
        isOpen={showTicketModal}
        onClose={() => setShowTicketModal(false)}
        width="w-[618px]"
        headerTitle="Submit New Ticket"
      >
        <AddNewTicket onClose={() => setShowTicketModal(false)} />
      </CustomModal>
    </header>
  );
};

export default Header;
