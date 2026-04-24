import { useState } from "react";

const Actions = ({ actionList, data }: any) => {
  const [hoveredAction, setHoveredAction] = useState<number | null>(null);

  return (
    <div className="bg-wrapper w-full mb-2 h-full">
      <h5 className="font-bold !text-base text-black mb-1">Quick Actions</h5>
      {actionList?.length === 0 ? (
        <div className="text-center mt-3">
          <p className="text-md font-medium text-gray-500">No action</p>
        </div>
      ) : (
        <div className="flex flex-wrap sm:flex-nowrap gap-2">
          {actionList?.map((action: any, i: number) => (
            <div
              key={i}
              className={`relative group bg-[#F5F5F5] rounded-full p-2 w-10 h-10 transition-all ${
                action.hoverColor || ""
              } flex items-center justify-center cursor-pointer`}
              onMouseEnter={() => setHoveredAction(i)}
              onMouseLeave={() => setHoveredAction(null)}
              onClick={
                action?.label == "Ban user" && data?.is_baned == true
                  ? ""
                  : action.onClick
              }
            >
              <span className="block group-hover:hidden">
                {action.defaultIcon}
              </span>
              {action.hoverIcon && (
                <span className="hidden group-hover:block">
                  {action.hoverIcon}
                </span>
              )}

              {hoveredAction === i && (
                <div className="absolute top-11 left-1/2 -translate-x-1/2 bg-white text-[#444444] text-xs px-2 py-1 rounded-[10000px] shadow-md border border-[#0000001A] whitespace-nowrap z-10">
                  {action.label}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Actions;
