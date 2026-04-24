import { ReactSVG } from "react-svg";
import { Link, useNavigate } from "react-router-dom";
import {
  arrowBlack,
  Call,
  Facebook,
  Instagram,
  Location,
  Sms,
  Twitter,
  WhiteArrow,
  WhiteLoadout,
} from "@components/Global/Icon";
import SellModal from "../Modals/HeaderModal/SellModal";
import { useState } from "react";
import useUserStore from "../Store/UseAuthStore";

type SocialLink = {
  to: string;
  icon: any;
  type: "internal" | "external";
};

type SectionLink = {
  label: string;
  to: string;
  icon?: any;
  type: "internal" | "external";
};

type Section = {
  title: string;
  links: SectionLink[];
};

type FooterData = {
  logo: string;
  social: SocialLink[];
  sections: Section[];
  copyright: string;
};

const footerData: FooterData = {
  logo: WhiteLoadout,
  social: [
    { to: "#", icon: Facebook, type: "external" },
    { to: "#", icon: Instagram, type: "external" },
    { to: "#", icon: Twitter, type: "external" },
  ],
  sections: [
    {
      title: "Quick Links",
      links: [
        { label: "Submit Ticket", to: "/Tickets", type: "internal" },
        {
          label: "Pricing Plans",
          to: "/subscriptionplandetail",
          type: "internal",
        },
        { label: "Help", to: "/help#faq", type: "internal" },
        { label: "Blogs", to: "/blogs", type: "internal" },
      ],
    },

    {
      title: "Legal",
      links: [
        {
          label: "Refund & Cancellation Policy",
          to: "/returnpolicy",
          type: "internal",
        },
        { label: "Terms of Service", to: "/termsofuse", type: "internal" },
        { label: "Privacy Policy", to: "/privacypolicy", type: "internal" },
        { label: "Disclaimer", to: "/disclaimer", type: "internal" },
        {
          label: "Community Guidelines",
          to: "/communityguidelines",
          type: "internal",
        },
      ],
    },
    {
      title: "Contact Info",
      links: [
        {
          label: "admin@loadoutp2p.com",
          to: "mailto:admin@loadoutp2p.com",
          icon: Sms,
          type: "external",
        },
        {
          label: "8132798901",
          to: "",
          icon: Call,
          type: "external",
        },
        {
          label: "9344 Persimmon brook trl Apt 309 Thonotosassa, FL33592",
          to: "",
          icon: Location,
          type: "external",
        },
      ],
    },
  ],
  copyright: "©{year} Loadout, All Rights Reserved.",
};

const Footer: React.FC = () => {
  const [sellModal, setSellModal] = useState(false);
  const navigate = useNavigate();
  const { isLoggedIn, user } = useUserStore();

  const handleNavigate = () => {
    if (!isLoggedIn()) {
      return setSellModal(true);
    } else {
      navigate("/addPost");
    }
  };

  const handleSupport = (link: any) => {
    if (!isLoggedIn() && link === "/Tickets") {
      return setSellModal(true);
    } else {
      navigate(link);
    }
  };

  const handleHashLinkClick = (hash: string, e: React.MouseEvent) => {
    e.preventDefault();

    if (window.location.pathname === "/") {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(`/${hash}`);

      setTimeout(() => {
        const element = document.getElementById(hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  return (
    <div className="lg:px-5 mt-5">
      <SellModal isVisible={sellModal} onClose={() => setSellModal(false)} />
      <div className="bg-[var(--color-bg-blue)] flex justify-between lg:flex-row md:flex-row flex-col py-12 px-5 rounded-10  relative lg:px-7.5 md:px-5 lg:items-center w-[80%] mx-auto">
        <div className="md:w-[50%] w-full lg:mb-0 mb-5">
          <h3 className="!text-white">List Gear. Sell Fast.</h3>
          <p className="text-white pr-5">
            Verified profiles, smart search, and seller analytics—built to move
            gear fast and clean.
          </p>
        </div>

        <div className="flex lg:flex-row flex-col gap-2">
          <button
            disabled={user?.is_baned == true ? true : false}
            className="group lg:px-9 px-4 border border-[#556B2F] font-bold text-black rounded-6 bg-[var(--color-bg-yellow)] lg:py-4.5 py-2 lg:text-[16px] text-[14px] flex items-center justify-center overflow-hidden transition-all duration-300 hover:cursor-pointer hover:bg-white hover:text-black "
          >
            <span className="flex items-center gap-2 transition-all duration-300 group-hover:flex-row-reverse group-hover:gap-2">
              <ReactSVG
                src={arrowBlack}
                className="arrow transition-all duration-300 group-hover:hidden"
              />
              <ReactSVG
                src={arrowBlack}
                className="arrow hidden transition-all duration-[3000ms] group-hover:inline group-hover:animate-slideFade"
              />
              <span
                className="transition-all duration-1000"
                onClick={() => handleNavigate()}
              >
                Post Your Listing
              </span>
            </span>
          </button>
          <button
            className="group lg:px-9 px-4 border border-[#556B2F] font-bold text-white rounded-6 bg-[#FFFFFF33] lg:py-4.5 py-2 lg:text-[16px] text-[14px] flex items-center justify-center overflow-hidden transition-all duration-300 hover:cursor-pointer hover:bg-white hover:text-black"
            onClick={() => navigate("productcategory")}
          >
            <span className="flex items-center gap-2 transition-all duration-300 group-hover:flex-row-reverse group-hover:gap-2">
              <ReactSVG
                src={WhiteArrow}
                className="arrow transition-all duration-300 group-hover:hidden"
              />
              <ReactSVG
                src={arrowBlack}
                className="arrow hidden transition-all duration-[3000ms] group-hover:inline group-hover:animate-slideFade"
              />
              <span className="transition-all duration-1000">Find Gear</span>
            </span>
          </button>
        </div>
      </div>
      <div className="lg:pb-5 bg-[var-(--color-bg-light-gray)] -mt-24">
        <div className="bg-[#111111] pt-33 rounded-t-10">
          <div className="container px-5">
            <div className="flex lg:flex-row flex-col justify-between lg:items-center py-5">
              <img
                src={footerData.logo}
                alt="logo"
                className="lg:w-[228px] md:w-[180px] w-[150px] lg:mb-0"
              />
              <div className="flex gap-2 py-3">
                {footerData.social.map((item, idx) =>
                  item.type === "internal" ? (
                    <a
                      href={item.to}
                      onClick={(e) => handleHashLinkClick("#faq", e)}
                      key={idx}
                      className="rounded-full overflow-hidden"
                    >
                      <ReactSVG src={item.icon} className="rounded-full" />
                    </a>
                  ) : (
                    <a
                      href={item.to}
                      key={idx}
                      className="rounded-full overflow-hidden"
                    >
                      <ReactSVG src={item.icon} className="rounded-full" />
                    </a>
                  ),
                )}
              </div>
            </div>

            <div className="w-full border mb-10 border-[var(--color-border-white-20)] lg:block hidden"></div>
            <div className="grid  lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 grid-cols-1 space-y-5 md:gap-5 gap-2">
              {footerData.sections.map((section, idx) => (
                <div key={idx}>
                  <p className="text-[20px] text-white font-satoshi font-black">
                    {section.title}
                  </p>
                  <ul>
                    {section.links.map((link, i) =>
                      link.type === "internal" ? (
                        <li
                          key={i}
                          onClick={() => handleSupport(link.to)}
                          className="text-[15px] font-satoshi font-normal text-white mt-3 flex items-center gap-3 cursor-pointer"
                        >
                          {link.icon && <ReactSVG src={link.icon} />}
                          {link.label}
                        </li>
                      ) : (
                        // </Link>
                        <Link to={link.to} key={i}>
                          <li className="text-[15px] font-satoshi font-normal text-white mt-3 flex items-center gap-3">
                            {link.icon && <ReactSVG src={link.icon} />}
                            {link.label}
                          </li>
                        </Link>
                      ),
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full border border-[var(--color-border-white-20)] lg:mt-0 !mt-5 container "></div>

          <div className="py-[25px] text-white text-center">
            <p>
              {footerData.copyright.replace(
                "{year}",
                new Date().getFullYear().toString(),
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
