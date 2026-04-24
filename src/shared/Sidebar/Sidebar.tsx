import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { IoMdClose } from "react-icons/io";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { sidebarData } from "./constant";
import logoutIcon from "../../assets/Admin/Icons/logout.svg";
import useUserStore from "@src/components/Store/UseAuthStore";
import { WhiteLoadout } from "@src/components/Global/Icon";

interface SidebarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar: React.FC<SidebarProps> = ({
  isSidebarOpen,
  setIsSidebarOpen,
}) => {
  const { user, logout } = useUserStore();
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleLogout = () => {
    logout();
    navigate("/signin");
    setIsSidebarOpen(false);
  };

  const toggleDropdown = (title: string) => {
    setOpenDropdown(openDropdown === title ? null : title);
  };

  const filterAllowPermission = user?.permissions?.filter(
    (val: any) => val?.isAllow === true,
  );

  const filterData =
    user?.role?.name === "Admin"
      ? sidebarData
      : sidebarData?.filter((item) =>
          filterAllowPermission?.some(
            (perm: any) =>
              perm?.module?.toLowerCase() === item?.title?.toLowerCase(),
          ),
        );

  return (
    <aside
      className={`bg-[var(--color-secondary)] transition-transform duration-300 z-40 fixed top-0 left-0 h-screen lg:translate-x-0 lg:static lg:block lg:w-[280px] w-full lg:overflow-y-hidden overflow-y-auto hide-scrollbar ${
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Logo */}
      <div className="mb-2 mx-auto py-5 px-6 lg:px-0 flex justify-between lg:justify-center items-center">
        <div className="w-56 mt-4">
          <img
            loading="lazy"
            src={WhiteLoadout}
            alt="main logo"
            className="w-full"
          />
        </div>
        <div className="lg:hidden flex justify-center">
          <IoMdClose
            size={24}
            className="cursor-pointer"
            onClick={() => setIsSidebarOpen(false)}
            color="white"
          />
        </div>
      </div>

      <div className="lg:flex lg:flex-col lg:justify-between h-[100vh] lg:h-[97vh] px-6">
        <div className="flex flex-col gap-1 overflow-y-scroll scrollbar-none">
          {filterData?.map((item, i) => (
            <div key={i}>
              {item.children ? (
                <>
                  <div
                    className={`font-roboto text-base font-normal flex items-center justify-between gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                      openDropdown === item.title
                        ? "bg-[#FDC700] text-black shadow-md"
                        : "text-[#B3B4B4]"
                    }`}
                    onClick={() => toggleDropdown(item.title)}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        loading="lazy"
                        src={
                          openDropdown === item.title
                            ? item.icons.activeIcon
                            : item.icons.icon
                        }
                        alt={item.title}
                        className="w-[18px] h-[18px]"
                      />
                      <p>{item.title}</p>
                    </div>

                    {openDropdown === item.title ? (
                      <IoIosArrowUp size={18} />
                    ) : (
                      <IoIosArrowDown size={18} />
                    )}
                  </div>

                  {openDropdown === item.title && (
                    <div className="pl-10 flex flex-col gap-1 mt-1">
                      {item.children.map((child, idx) => (
                        <NavLink
                          key={idx}
                          to={child.path}
                          className={({ isActive }) =>
                            `text-sm font-roboto flex items-center p-2 rounded-md transition-all ${
                              isActive
                                ? "text-[#FDC700] font-medium"
                                : "text-[#B3B4B4]"
                            }`
                          }
                          onClick={() => setIsSidebarOpen(false)}
                        >
                          {child.title}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `font-roboto text-base font-normal flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                      isActive
                        ? "bg-[#FDC700] text-black shadow-md"
                        : "text-[#B3B4B4]"
                    }`
                  }
                  onClick={() => setIsSidebarOpen(false)}
                >
                  {({ isActive }) => (
                    <>
                      <img
                        loading="lazy"
                        src={isActive ? item.icons.activeIcon : item.icons.icon}
                        alt={item.title}
                        className="w-[18px] h-[18px]"
                      />
                      <p>{item.title}</p>
                    </>
                  )}
                </NavLink>
              )}
            </div>
          ))}
        </div>

        <div className="mb-20">
          <div
            className="font-roboto text-[#FB3939] bg-[#FF000033] text-base font-normal flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all"
            onClick={handleLogout}
          >
            <img
              loading="lazy"
              src={logoutIcon}
              alt="logout"
              className="w-[18px] h-[18px]"
            />
            <p>Logout</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
