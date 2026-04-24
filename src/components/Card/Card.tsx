import React from "react";

type CardProps = {
  title: string;
  description: string;
  link: string;
};

const Card: React.FC<CardProps> = ({ title, description, link }) => {
  const handleNavigate = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };
  return (
    <div
      className="flex flex-col border border-[#0000001A] cursor-pointer rounded-[20px] p-6.5 hover:shadow transition duration-300 bg-white"
      onClick={() => handleNavigate(link)}
    >
      <h3 className="!text-[18px] text-[#252525]">{title}</h3>
      <p className="!text-[16px] text-[#252525]">{description}</p>
    </div>
  );
};

export default Card;
