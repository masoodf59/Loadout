import SwitchToggle from "../SwtichToggle";

const SettingNotification = () => {
  const data = [
    {
      title: "Registration alert",
      desc: "Get notified when a new seller registers",
      checked: true,
    },
    {
      title: "Flag / Report alert",
      desc: "Notify when a listing or user is being flagged or reported",
      checked: true,
    },
  ];
  return (
    <div>
      <h3 className="!text-[#D1D2D4] !text-base border-b-2 border-dashed mb-5 pb-3">
        Notification Settings
      </h3>
      {data.map((item, i) => (
        <div
          key={i}
          className="flex justify-between items-center gap-2 !text-[#D1D2D4] border-b-2 border-dashed mb-5 pb-5 last:mb-0 last:border-0"
        >
          <div className="font-roboto text-[#252525] text-sm font-normal ">
            <h6 className="text-base font-bold text-black mb-2">
              {item.title}
            </h6>
            <p>{item.desc}</p>
          </div>
          <SwitchToggle checked={item.checked} />
        </div>
      ))}
    </div>
  );
};

export default SettingNotification;
