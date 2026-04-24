import  { useState } from "react";
import AllNotification from "./AllNotication";
import Noti1 from "../../../assets/Admin/Icons/noti1.svg";
import Noti2 from "../../../assets/Admin/Icons/noti2.svg";

const Notification = () => {
  const btns = [{ text: "All" }, { text: "Unread" }];
  const [activeBtn, setActiveBtn] = useState(btns[0].text);

  const notifications = [
    {
      img: Noti1,
      title: "New borrower registered",
      desc: "“Hi, I had a quick question about the repayment terms…”",
      time: "11:54am",
      count: 1,
      bg: "#F2A5161A",
    },
    {
      img: Noti2,
      title: "Someone tried to login from anonymous location ",
      desc: "Check activity and take action",
      time: "11:54am",
      count: 1,
      bg: "#FBF7EA",
    },
    {
      img: Noti2,
      title: "Someone tried to login from anonymous location ",
      desc: "Check activity and take action",
      time: "11:54am",
      bg: "#FBF7EA",
    },
  ];
  const unreadNotifications = notifications.filter((n) => n.count);

  const renderContent = () => {
    switch (activeBtn) {
      case "All":
        return <AllNotification data={notifications} />;
      case "Unread":
        return <AllNotification data={unreadNotifications} />;
      default:
        return <p>No Content</p>;
    }
  };

  return (
    <div className="w-full h-full relative">
      <div className="h-[50px] flex gap-2 overflow-x-auto bg-[var(--color-bg)] mb-5 sticky -top-3.5 z-10">
        {btns.map((item, i) => (
          <button
            key={i}
            onClick={() => setActiveBtn(item.text)}
            className={`flex items-center whitespace-nowrap justify-center gap-2 text-sm md:text-base font-medium font-roboto pb-2 cursor-pointer w-full max-w-[80px] md:max-w-[120px] border-b-2 transition-all duration-300 ease-in-out ${
              activeBtn === item.text
                ? "text-[var(--primary)] border-b-[#574E35]"
                : "border-b-transparent"
            }`}
          >
            {item.text}
            {item.text === "Unread" && unreadNotifications.length > 0 && (
              <span className="text-xs w-4 h-4 bg-[#C52707] rounded-full flex items-center justify-center text-white ml-1">
                {unreadNotifications.length}
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="bg-wrapper mb-5">{renderContent()}</div>
    </div>
  );
};

export default Notification;
