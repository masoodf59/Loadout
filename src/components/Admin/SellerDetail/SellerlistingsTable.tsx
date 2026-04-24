import { useState } from "react";
import { LiaUserMinusSolid } from "react-icons/lia";
import { useNavigate } from "react-router-dom";
import DropdownActions from "@components/Admin/TableDropdown/DropDownActions";
import TanDataTable, {
  type CustomColumnDef,
} from "@components/Admin/Data-table/TanDataTable";
import ProfileIcon from "../../../assets/Images/userDummy.png";
import { getImage } from "@src/utils/GetImageUrl";

interface SellerProps {
  id: number;
  user: {
    image: string;
    name: string;
  };
  price: string;
  listing_date: string;
  images_attached: number;
  condition?: string;
  location: string;
  status: string;
}

interface CustomLinkProp {
  customLink?: (row: { id: string | number }) => void;
  data?: any;
  onTabChange?: (status: string) => void;
  loading?: boolean;
  error?: boolean;
}

const SellerlistingsTable: React.FC<CustomLinkProp> = ({
  customLink,
  data,
  onTabChange,
  loading,
  error,
}) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("All");

  const tableData: SellerProps[] =
    data?.records?.map((list: any) => ({
      id: list?.id,
      user: {
        image: getImage(list?.images?.[0]?.image_url, ProfileIcon),
        name: list?.title ?? "N/A",
      },
      price: list?.price ?? "N/A",
      listing_date: list?.created_at?.slice(0, 10),
      images_attached: list?.images?.length ?? 0,
      location: list?.zip_code ?? "N/A",
      status: list?.status ?? "N/A",
    })) ?? [];

  const columns: CustomColumnDef<SellerProps>[] = [
    {
      id: "user",
      accessorKey: "user",
      header: "Product name",
      accessorFn: (row: any) => row.user,
      enableSorting: true,
      cell: ({ getValue }) => {
        const user = getValue() as SellerProps["user"];
        return (
          <div className="flex items-center gap-2 py-[2px] mr-5">
            <img
              src={user.image}
              alt={user.name}
              className="w-[30px] h-[30px] md:w-[36px] md:h-[36px] shrink-0 rounded-lg "
            />
            <div className="whitespace-nowrap font-bold text-sm text-[#252525]">
              {user.name}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "price",
      header: "Price",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "listing_date",
      header: "Listing date",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "images_attached",
      header: "Images attached",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "location",
      header: "Location",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "status",
      header: "Bump Status",
      cell: ({ getValue }) => {
        const status = getValue() as SellerProps["status"];
        const baseClasses =
          "capitalize px-4 py-1 text-xs font-medium border rounded-full inline-block";
        let statusClass = "";

        if (status?.toLowerCase() === "active") {
          statusClass = "text-[#067647] border-2 border-[#067647]";
        } else if (status?.toLowerCase() === "pending") {
          statusClass = "text-[#B42318] border-2 border-[#D92D20]";
        } else {
          statusClass = "text-gray-500 border-2 border-gray-300";
        }

        return (
          <span className={`${baseClasses} ${statusClass}`}>{status}</span>
        );
      },
    },
  ];

  const getTabCounts = () => {
    if (!data?.counts) return [];

    const counts = data.counts; // your API provides this
    const total = counts?.all || 0;

    return [
      { label: `All (${total})`, status: "All" },
      { label: `Active (${counts.active || 0})`, status: "Active" },
      { label: `Pending (${counts.pending || 0})`, status: "Pending" },
      { label: `Sold (${counts.sold || 0})`, status: "Sold" },
      {
        label: `Featured Posts (${counts.featured_posts || 0})`,
        status: "Featured Posts",
      },
      { label: `Archives (${counts.archives || 0})`, status: "Archives" },
      { label: `Rejected (${counts.archives || 0})`, status: "rejected" },
    ];
  };

  const tabs = getTabCounts();

  const handleTabClick = (status: string) => {
    setActiveTab(status);
    onTabChange?.(status === "All" ? "" : status);
  };

  return (
    <div className="lg:col-span-2 col-span-1 py-2">
      <h3 className="text-[#3E3E3E] !text-lg md:!text-2xl mb-4">
        Manage seller listings
      </h3>

      <div className="mb-4 flex gap-3 overflow-x-auto">
        {tabs.map((tab) => (
          <div
            key={tab.status}
            className={`cursor-pointer px-3 py-1 whitespace-nowrap rounded text-sm font-medium ${
              activeTab === tab.status
                ? "text-[#252525] underline"
                : "text-[#727272]"
            }`}
            onClick={() => handleTabClick(tab.status)}
          >
            {tab.label}
          </div>
        ))}
      </div>

      <TanDataTable
        columns={columns}
        data={tableData}
        showActions={true}
        clickableColumns={[0, 1]}
        isLoading={loading}
        isError={error}
        onCellClick={(item) => {
          if (customLink) {
            customLink(item);
          } else {
            navigate(`/admin/manage-listings/${item.id}`);
          }
        }}
        actions={(row) => {
          return (
            <>
              <DropdownActions
                onView={() => {
                  if (customLink) {
                    customLink(row);
                  } else {
                    navigate(`/admin/manage-listings/${row.id}`);
                  }
                }}
              />
            </>
          );
        }}
      />
    </div>
  );
};

export default SellerlistingsTable;
