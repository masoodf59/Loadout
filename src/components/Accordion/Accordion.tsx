import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export interface FAQItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  data: FAQItem[];
}

const Accordion: React.FC<AccordionProps> = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const toggleIndex = (index: number) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);

  return (
    <div id="faq">
      {data.map((item, index) => {
        const isActive = activeIndex === index;
        const icon = isActive ? "−" : "+";
        const iconBgColor = isActive ? "#A19D9D" : "#574E35";

        return (
          <div
            key={index}
            className="lg:p-[20px] p-[10px] hover:shadow-md"
            style={{
              marginBottom: "10px",
              backgroundColor: isActive ? "#f7f1e3" : "white",
              borderRadius: isActive ? "18px" : "12px",
              border: "1px solid #ddd",
              transition: "all 2s ease",
            }}
          >
            <button
              onClick={() => toggleIndex(index)}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "100%",
                background: "none",
                border: "none",
                fontWeight: "bold",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <span className="w-[90%] text-start ">
                {index + 1}. {item.question}
              </span>
              <span
                className="w-[10%]"
                style={{
                  backgroundColor: iconBgColor,
                  color: "white",
                  borderRadius: "50%",
                  width: "24px",
                  height: "24px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: "20px",
                  fontFamily: "roboto",
                  fontWeight: "bold",
                  transition: `all 300ms ease`,
                }}
              >
                {icon}
              </span>
            </button>
            {isActive && (
              <div
                className="faq-content"
                dangerouslySetInnerHTML={{ __html: item?.answer }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
