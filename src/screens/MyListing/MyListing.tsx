import React, { useEffect, useRef, useState } from "react";
import Searchbar from "@components/Searchbar/Searchbar";
import CommonButton from "@components/Buttons/CommonButton";
import {
  BlackPlusIcon,
  NotFound,
  WhitebgSearch,
} from "@components/Global/Icon";
import { ReactSVG } from "react-svg";
import { Link, useNavigate } from "react-router-dom";
import {
  DeleteMineProduct,
  GetMineProducts,
  GetMyStats,
  ToggleProduct,
  UpdateMineProduct,
} from "@src/api/Services/ProductServices";
import MarkAsSoldModal from "@src/components/Modals/MyListingModals/MarkAsSoldModal";
import DeleteModal from "@src/components/Modals/MyListingModals/DeleteModal";
import ImportListingModal from "@src/components/Modals/MyListingModals/ImportListingModal";
import ExportListingModal from "@src/components/Modals/MyListingModals/ExportListingModal";
import { motion } from "framer-motion";
import { toast } from "sonner";
import MyListingProductCard from "@src/components/ProductCard/MyListingCard";
import { IoEllipsisVerticalSharp } from "react-icons/io5";
import ReusableDropdown from "@components/DropDown/ReusableDropdown";
import { BulkImportProducts } from "@src/api/Services/Admin/ListingServices";
import useUserStore from "@src/components/Store/UseAuthStore";
import SavedProductCard from "@src/components/ProductCard/SavedProductCard";
import ModalStructure from "@src/components/ModalStructure/ModalStructure";
import BumpToTop from "./Components/BumpToTop";

type Tab =
  | "active"
  | "pending"
  | "sold"
  | "featured"
  | "archived"
  | "liked"
  | "rejected";

const SkeletonCard: React.FC<{ width?: string; height?: string }> = ({
  width = "100%",
  height = "350px",
}) => (
  <motion.div
    className="bg-gray-200 rounded-lg"
    style={{ width, height }}
    initial={{ opacity: 0.3 }}
    animate={{ opacity: [0.3, 0.6, 0.3] }}
    transition={{ duration: 1.2, repeat: Infinity }}
  />
);

const MyListing: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("active");
  const [productsByTab, setProductsByTab] = useState<Record<Tab, any>>({
    active: [],
    pending: [],
    sold: [],
    featured: [],
    archived: [],
    liked: [],
    rejected: [],
  });
  const [count, setCount] = useState<Record<Tab, number>>({
    active: 0,
    pending: 0,
    sold: 0,
    featured: 0,
    archived: 0,
    liked: 0,
    rejected: 0,
  });
  const [searchValue, setSearchValue] = useState("");
  const [filteredProducts, setFilteredProducts] = useState<any>([]);
  const [showSoldModal, setShowSoldModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [soldData, setSoldData] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<string | null>("");
  const [loadingDelete, setLoadingDelete] = useState(false);
  const [selectUser, setSelectUser] = useState<any | null>(null);
  const [bumpData, setBumpData] = useState<any | null>(null);
  const [feedback, setFeedback] = useState<string>("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [csvData, setCsvData] = useState<any>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { user } = useUserStore();
  const [openBumpModal, setOpenBumpModal] = useState(false);

  const fetchProductsCount = async () => {
    try {
      const res = await GetMyStats();
      if (res?.success) {
        setCount(res.payload);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const fetchProducts = async (tab: Tab) => {
    try {
      setLoading(true);
      const resp = await GetMineProducts(tab);
      if (resp?.success) {
        setProductsByTab((prev) => ({
          ...prev,
          [tab]: resp.payload.records || [],
        }));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDeleteModal = (value: any) => {
    setDeleteId(value?.id);
    setSoldData(value);
    setShowDeleteModal(true);
  };
  const handleOpenSoldModal = (value: any) => {
    setSoldData(value);
    setShowSoldModal(true);
  };
  const handleOpenBumpModal = (value: any) => {
    setBumpData(value);
    setOpenBumpModal(true);
  };

  const handleImport = () => {
    setDropdownOpen(false);
    setShowImportModal(true);
  };

  const handleImportSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append("csv", csvData);
      const result = await BulkImportProducts(formData);
      if (result?.success) {
        toast.success(result?.message);
        setShowImportModal(false);
      }
    } catch (error) {
      throw error;
    }
  };

  const handleExport = () => {
    setDropdownOpen(false);
    handleExportSubmit("CSV");
  };

  const handleExportSubmit = (format: string) => {
    const products = productsByTab?.[activeTab] ?? [];

    const headers = [
      "title",
      "price",
      "shipping_terms",
      "zip_code",
      "lat",
      "lng",
      "description",
      "images",
      "what_include",
      "category_id",
      "term_Options",
      "agree",
      "confirm",
    ];

    const escapeCsv = (value: any) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvRows = products?.map((product: any = {}) => {
      const shippingTerms = JSON.stringify(
        product?.shipping_terms?.length
          ? product.shipping_terms
          : ["Standard Shipping", "Express Delivery"],
      );

      const images = JSON.stringify(
        product?.images?.length
          ? product.images.map((img: any) => img?.image_url ?? "")
          : [],
      );

      return [
        escapeCsv(product?.title),
        escapeCsv(product?.price),
        escapeCsv(shippingTerms),
        escapeCsv(product?.zip_code),
        escapeCsv(product?.lat),
        escapeCsv(product?.lng),
        escapeCsv(product?.description),
        escapeCsv(images),
        escapeCsv(product?.what_include),
        escapeCsv(product?.category_id),
        escapeCsv("30-day return policy"),
        escapeCsv(true),
        escapeCsv(true),
      ].join(",");
    });

    const csvContent = [headers.join(","), ...csvRows].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `listings-export-${activeTab}-${
      new Date().toISOString().split("T")[0]
    }.${format.toLowerCase()}`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success(`Exported ${products.length} listings as ${format}`);
    setShowExportModal(false);
  };

  const handleRemoveFromPending = async (val: any) => {
    try {
      const payload = {
        status: "active",
      };
      const resp = await UpdateMineProduct(val?.id, payload);
      if (resp?.success === true) {
        toast.success("Product remove from pending list");
        fetchProducts(activeTab);
        fetchProductsCount();
      }
    } catch (error) {
      throw error;
    }
  };
  const handleMarkAsPending = async (val: any) => {
    try {
      const payload = {
        status: "pending",
      };
      const resp = await UpdateMineProduct(val?.id, payload);
      if (resp?.success === true) {
        toast.success("Product mark as pending successfully");
        fetchProducts(activeTab);
        fetchProductsCount();
      }
    } catch (error) {
      throw error;
    }
  };
  const handleMarkAsSold = async () => {
    try {
      if (!selectUser) {
        toast.error("Buyer is required");
        return;
      }

      const payload = {
        status: "sold",
        sold_to: selectUser?.id,
      };
      const resp = await UpdateMineProduct(soldData?.id, payload);
      if (resp?.success === true) {
        toast.success("Product mark as sold successfully");
        fetchProducts(activeTab);
        fetchProductsCount();
        setShowSoldModal(false);
      }
    } catch (error) {
      throw error;
    }
  };

  const handleDeleteProduct = async () => {
    try {
      setLoadingDelete(true);
      const resp = await DeleteMineProduct(deleteId);
      if (resp.success === true) {
        toast.success("Product deleted successfully");
        setShowDeleteModal(false);
        fetchProducts(activeTab);
        fetchProductsCount();
        setSoldData(null);
        setDeleteId("");
      }
    } catch (error) {
      throw error;
    } finally {
      setLoadingDelete(false);
    }
  };

  const handleToggleStatus = async (id: any) => {
    try {
      const payload = { product_id: id };
      const resp = await ToggleProduct(payload);
      if (resp?.success) {
        toast.success("Product status updated successfully");
        fetchProducts(activeTab);
      }
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    fetchProducts(activeTab);
  }, [activeTab]);

  useEffect(() => {
    fetchProductsCount();
  }, [activeTab]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const activeProductsToRender =
    searchValue.trim() !== ""
      ? filteredProducts
      : productsByTab[activeTab] || [];
  const tabs: { key: Tab; label: string }[] = [
    { key: "active", label: `Active (${count.active})` },
    { key: "pending", label: `Pending (${count.pending})` },
    { key: "sold", label: `Sold (${count.sold})` },
    { key: "featured", label: `Featured Posts (${count.featured})` },
    { key: "archived", label: `Archived (${count.archived})` },
    { key: "liked", label: `Liked (${count.liked})` },
    { key: "rejected", label: `Rejected (${count.rejected || 0})` },
  ];

  useEffect(() => {
    if (!searchValue.trim()) {
      setFilteredProducts([]);
      return;
    }

    const products = productsByTab[activeTab] || [];

    const filtered = products.filter((product: any) =>
      product?.title?.toLowerCase().includes(searchValue),
    );

    setFilteredProducts(filtered);
  }, [searchValue, activeTab, productsByTab]);

  const planName = user?.green_subscriptions?.[0]?.plan?.name?.toLowerCase();
  const canImport = planName === "standard seller" || planName === "pro seller";
  const dropdownItems = [
    { label: "Import", onClick: handleImport },
    { label: "Export", onClick: handleExport },
  ];
  const filterDropDownData = canImport
    ? dropdownItems
    : dropdownItems?.filter((val: any) => val?.label !== "Import");

  return (
    <div className="lg:px-0 px-2.5 container lg:pt-15 pb-20 py-20">
      <nav className="text-[#252525B2] mb-8">
        <Link to="/" className="hover:text-black">
          Home
        </Link>{" "}
        &gt; <span className="font-semibold text-black">Manage Listings</span>
      </nav>

      <div className="flex flex-wrap lg:flex-row flex-col lg:justify-between mb-6 lg:items-center">
        <p className="capitalize lg:text-4xl md:text-3xl text-2xl font-bold">
          Manage and view your Listings
        </p>
        <div className="flex lg:flex-row flex-col gap-2.5 items-center">
          <Searchbar
            showSearchbar
            leftIcon={<ReactSVG src={WhitebgSearch} />}
            placeholder="Search Listings"
            onChange={(e) => setSearchValue(e.target.value.toLowerCase())}
            containerStyle="py-1.5 md:py-3 w-full lg:w-[341px] rounded-10 bg-[var(--color-bg-light-gray)]"
          />
          <div className="lg:w-fit w-full flex justify-center items-center">
            <CommonButton
              label="New Listing"
              disabled={user?.is_baned === true}
              left_icon={BlackPlusIcon}
              onClick={() => navigate("/addPost")}
              buttonContainerStyle="w-full text-black font-semibold justify-center bg-[var(--color-bg-yellow)]"
            />
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="p-2 cursor-pointer rounded-full hover:bg-gray-100"
              >
                <IoEllipsisVerticalSharp size={24} />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 z-10">
                  <ReusableDropdown
                    items={filterDropDownData}
                    containerClass="min-w-[150px]"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex border-b border-b-[#2525251A] mb-4 gap-6 text-[16px] font-semibold overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`pb-2 cursor-pointer whitespace-nowrap ${
              activeTab === tab.key
                ? "border-b-2 border-black text-black"
                : "text-gray-500"
            }`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 grid-cols-1920 2xl:grid-cols-6  gap-3grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4  2xl:grid-cols-5 gap-4">
          {[...Array(8)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : activeProductsToRender?.length > 0 ? (
        <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 grid-cols-1920 2xl:grid-cols-6  gap-3">
          {activeProductsToRender?.map((item: any) => {
            if (activeTab === "liked") {
              return (
                <>
                  <SavedProductCard
                    key={item.id}
                    item={item}
                    handleUpdateStatus={(id: number | undefined) =>
                      handleToggleStatus(id)
                    }
                  />
                </>
              );
            } else {
              return (
                <>
                  <MyListingProductCard
                    key={item.id}
                    item={item}
                    onBtnClick={() => handleOpenDeleteModal(item)}
                    onSoldClick={() => handleOpenSoldModal(item)}
                    onBumpClick={() => handleOpenBumpModal(item)}
                    onEditClick={() =>
                      navigate(`/edit-listing`, {
                        state: { isEdit: true, product: item },
                      })
                    }
                    onPendingClick={() => handleMarkAsPending(item)}
                    onRemoveFromPendingClick={() =>
                      handleRemoveFromPending(item)
                    }
                  />
                </>
              );
            }
          })}
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center my-10">
          <img src={NotFound} alt="not found" />
          <p className="text-lg text-center text-gray-800 font-medium">
            Listings Not Found
          </p>
        </div>
      )}

      <MarkAsSoldModal
        isVisible={showSoldModal}
        onClose={() => setShowSoldModal(false)}
        onSoldClick={() => handleMarkAsSold()}
        soldItemData={soldData}
        setSelectUser={setSelectUser}
        setFeedback={setFeedback}
      />

      <BumpToTop
        isVisible={openBumpModal}
        onClose={() => setOpenBumpModal(false)}
        data={bumpData}
      />

      <DeleteModal
        isVisible={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onDelete={() => handleDeleteProduct()}
        loading={loadingDelete}
        itemData={soldData}
      />
      <ImportListingModal
        isVisible={showImportModal}
        onClose={() => {
          setShowImportModal(false);
          setCsvData(null);
        }}
        onImport={handleImportSubmit}
        getCsvData={setCsvData}
        setCsvFileName={csvData}
      />
      <ExportListingModal
        isVisible={showExportModal}
        onClose={() => setShowExportModal(false)}
        onExport={handleExportSubmit}
        productCount={productsByTab[activeTab]?.length || 0}
      />
    </div>
  );
};

export default MyListing;
