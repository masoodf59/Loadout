import React from "react";
import ModalStructure from "@components/ModalStructure/ModalStructure";
import CommonButton from "@components/Buttons/CommonButton";
import { Delete } from "lucide-react";

interface ImportListingModalProps {
  isVisible: boolean;
  onClose: () => void;
  onImport: (file: File) => void;
  getCsvData: (file:any) => void;
  setCsvFileName:any
}

const ImportListingModal: React.FC<ImportListingModalProps> = ({
  isVisible,
  onClose,
  onImport,
  getCsvData,
  setCsvFileName
}) => {
  

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      
      const file = e.target.files[0];
      getCsvData(file)
      // Papa.parse(file, {
      //   header: true,
      //   skipEmptyLines: true,
      //   complete: (result: any) => {
      //     const products = result.data.map((item: any) => ({
      //       title: item.title,
      //       price: Number(item.price),
      //       shipping_terms: JSON.parse(item.shipping_terms.replace(/'/g, '"')),
      //       zip_code: item.zip_code,
      //       lat: Number(item.lat),
      //       lng: Number(item.lng),
      //       description: item.description,
      //       images: JSON.parse(item.images.replace(/'/g, '"')),
      //       what_include: item.what_include,
      //       category_id: Number(item.category_id),
      //       term_Options: item.term_Options,
      //       agree: item.agree === "true" || item.agree === true,
      //       confirm: item.confirm === "true" || item.confirm === true,
      //     }));
      //     getCsvData(products)
      //     console.log(products, "gsfadhgsdjhskjfhkdjshfkjds");
      //   },
      // });
    } else {
      return
    }
  };


  const removeFile = () => {
    getCsvData(null);
  };

  const handleImport = () => {
    if (setCsvFileName) {
      onImport(setCsvFileName);
    }
  };

  return (
    <ModalStructure
      isVisible={isVisible}
      onClose={onClose}
      modalClassName="lg:max-w-[630px] w-full !overflow-y-auto"
    >
      <p className="text-xl font-khula font-bold mb-4">
        Import Listings
      </p>

      <p className="text-dark-grey font-roboto text-[14px] mb-4">
        Upload a CSV or Excel file to import your product listings.{" "}
        <a
          href="/sample-products.csv"
          download
          className="text-blue-500 underline"
        >
          Download sample CSV template
        </a>
      </p>

      <label
        htmlFor="fileInput"
        className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer transition hover:border-blue-400"
      >
        <input
          id="fileInput"
          type="file"
          accept=".csv"
          className="hidden"
          onChange={handleFileChange}
        />

        {setCsvFileName ? (
          <div className="flex items-center justify-between w-full bg-gray-200 p-3 rounded-xl">
            <span className="truncate max-w-xs text-sm">
              {setCsvFileName?.name}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                removeFile();
              }}
              className="text-red-500 hover:text-red-700"
            >
              <Delete className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <>
            <p className="mb-2 font-medium">
              Drag & drop your file here
            </p>
            <p className="text-sm text-gray-500 mb-4">
              or
            </p>

            <CommonButton
              label="Browse Files"
              buttonContainerStyle="!w-fit -z-10 !px-[40px] !text-[16px] text-white !font-roboto !font-semibold bg-[var(--color-bg-blue)]"
            />

            <p className="mt-4 text-sm text-gray-500">
              Supported formats: CSV.
            </p>
          </>
        )}
      </label>


      <div className="w-full flex lg:flex-row flex-col justify-end gap-2 mt-8">
        <CommonButton
          label="Cancel"
          onClick={onClose}
          buttonContainerStyle="!lg:w-fit !w-full !px-[60px] border border-[#556B2F] text-sm font-medium text-[#252525] rounded-[6px]"
        />

        <CommonButton
          label="Import Listings"
          onClick={handleImport}
          disabled={!setCsvFileName}
          buttonContainerStyle={`!lg:w-fit !w-full !px-[40px] !text-[16px] text-white !font-roboto !font-semibold ${setCsvFileName
            ? "bg-[var(--color-bg-golden)]"
            : "bg-gray-400 cursor-not-allowed"
            }`}
        />
      </div>
    </ModalStructure>
  );
};

export default ImportListingModal;
