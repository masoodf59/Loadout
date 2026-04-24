import Accordion from "@components/Accordion/Accordion";
import Card from "@components/Card/Card";
import { searchCircle } from "@components/Global/Icon";
import Searchbar from "@components/Searchbar/Searchbar";
import cards from "@data/cards";
import faqData from "@data/faqs";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ReactSVG } from "react-svg";

const Help = () => {
  const [searchValue, setSearchvalue] = useState("");

  const filterData = cards?.filter((val: any) =>
    val?.title?.toLowerCase().includes(searchValue.toLowerCase()),
  );

  return (
    <div className="flex flex-col">
      <div className="2xl:max-w-[70%] mx-auto w-[98%]  px-4 pb-10 lg:px-0">
        <nav className="my-8.5 text-sm text-gray-500">
          <Link to="/">Home</Link> &gt;{" "}
          <span className="text-[#000]">
            <strong>Help</strong>
          </span>
        </nav>
        <div className="flex flex-col gap-12.5">
          <div className="relative bg-[#FBF7EA] rounded-[20px] py-15 px-6 w-full mx-auto flex flex-col items-center overflow-hidden">
            <div
              className="absolute top-1/2 w-40 h-40 bg-[#E8DDC15E] rounded-full"
              style={{ left: 0, transform: "translate(-50%, -50%)" }}
            ></div>

            <div
              className="absolute top-1/2 w-40 h-40 bg-[#E8DDC15E] rounded-full"
              style={{ right: 0, transform: "translate(50%, -50%)" }}
            ></div>

            <h3 className="w-full text-center">How Can We Help You?</h3>

            <div className="relative w-full max-w-md z-10">
              <Searchbar
                showSearchbar={true}
                rightIcon={<ReactSVG src={searchCircle} />}
                value={searchValue}
                onChange={(e) => setSearchvalue(e.target.value)}
                placeholder="Search Listings"
                containerStyle="flex items-center lg:w-[549px] w-full rounded-[30px]  bg-[#F0EFEF]"
                RemoveSearchText={() => setSearchvalue("")}
              />
            </div>
          </div>
          <div className="">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mx-auto">
              {filterData?.map((card, index) => (
                <Card
                  key={index}
                  title={card.title}
                  description={card.description}
                  link={card?.link}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col bg-[#F9F7F3] gap-6.5 lg:py-[60px] 2xl:max-w-[70%] mx-auto w-[98%] lg:px-[135px] py-12.5 px-6.5">
        <h3 className="w-full text-center">
          Frequently Asked Questions (FAQs)
        </h3>
        <Accordion data={faqData} />
      </div>
    </div>
  );
};

export default Help;
