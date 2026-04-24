import { useState } from "react";
import { RiLockPasswordLine } from "react-icons/ri";
import { FaUser } from "react-icons/fa";
import Account from "./Account";
import Security from "./Security";
import SettingNotification from "./SettingNotification";

const Settings = () => {
  const btns = [
    {
      text: "Account",
      icon: <FaUser size={18} />,
    },
    {
      text: "Security",
      icon: <RiLockPasswordLine size={18} />,
    },
    // {
    //   text: "Notification",
    //   icon: <IoMdNotificationsOutline size={18} />,
    // },
  ];

  const [activeBtn, setActiveBtn] = useState(btns[0].text);

  const renderContent = () => {
    switch (activeBtn) {
      case "Account":
        return <Account />;
      case "Security":
        return <Security />;
      case "Notification":
        return <SettingNotification />;
      default:
        return <p>No Content</p>;
    }
  };

  return (
    <div className="w-full h-full relative">
      <div className="h-[50px] flex gap-2 overflow-x-auto bg-[var(--color-bg)] mb-5 sticky -top-4.5 z-10">
        {btns.map((item) => (
          <button
            key={item.text}
            onClick={() => setActiveBtn(item.text)}
            className={`flex items-center whitespace-nowrap justify-center gap-1 text-sm md:text-base font-medium font-roboto pb-2 cursor-pointer w-full max-w-[150px] border-b-2 transition-all duration-300 ease-in-out ${
              activeBtn === item.text
                ? "text-[#252525] border-b-[#574E35]"
                : "border-b-transparent text-gray-600"
            }`}
          >
            {item.icon}
            {item.text}
          </button>
        ))}
      </div>
      <div className="bg-wrapper mb-3">{renderContent()}</div>
    </div>
  );
};

export default Settings;
