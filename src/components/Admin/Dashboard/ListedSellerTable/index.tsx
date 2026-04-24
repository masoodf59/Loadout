import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LiaUserMinusSolid } from "react-icons/lia";
import { RiErrorWarningLine } from "react-icons/ri";
import TanDataTable, {
  type CustomColumnDef,
} from "@components/Admin/Data-table/TanDataTable";
import ProfileIcon from "../../../../assets/Images/userDummy.png";
import DropdownActions from "@components/Admin/TableDropdown/DropDownActions";
import Searchbar from "@components/Admin/Searchbar";
import FilterDropdown from "@components/Admin/FilterDropdown";
import { toast } from "sonner";
import { GetDashboardSellers } from "@src/api/Services/Admin/DashboardServices";
import { getImage } from "@src/utils/GetImageUrl";
interface SellerTableProps {
  id: number;
  user: {
    image: string;
    name: string;
    email: string;
  };
  total_listings: string | number;
  registration_date: string;
  featured_products: string | number;
  tier_type: string;
  status: string;
}
const ListedSellerTable = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [sellers, setSellers] = useState<SellerTableProps[]>([]);

  const GetAllSellers = async () => {
    setIsLoading(true);
    setIsError(false);

    try {
      const resp = await GetDashboardSellers({
        search: searchTerm,
        status,
      });

      if (resp?.success) {
        setSellers(resp?.payload?.records || []);
      } else {
        setIsError(true);
        toast.error(resp?.message || "Failed to fetch sellers");
      }
    } catch (error) {
      setIsError(true);
      toast.error("An error occurred while loading sellers.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    GetAllSellers();
  }, [searchTerm, , status]);

  const options = [
    { value: "", label: "All" },
    { value: "Active", label: "Active" },
    { value: "Inactive", label: "Inactive" },
  ];
  const data: SellerTableProps[] = sellers.map((seller) => ({
    id: seller?.id,
    user: {
      image: seller?.image,
      name: seller?.username ?? "N/A",
      email: seller?.email ?? "N/A",
    },
    total_listings: seller?.activeProductsCount?.toString() ?? "0",
    registration_date: seller?.joining_date?.slice(0, 10) ?? "",
    featured_products: seller?.featuredProductsCount?.toString() ?? "0",
    tier_type: "Basic",
    status: seller?.status ?? "Unverified",
  }));
  const columns: CustomColumnDef<SellerTableProps>[] = [
    {
      id: "user",
      accessorKey: "user",
      header: "Seller Name",
      accessorFn: (row) => row.user,
      enableSorting: true,
      cell: ({ getValue }) => {
        const user = getValue() as SellerTableProps["user"];
        return (
          <div className="flex items-center gap-3 py-[2px]">
            <img
              src={getImage(user.image, ProfileIcon)}
              alt={user.name}
              className="w-[36px] h-[36px] rounded-full object-cover"
            />
            <div>
              <div className="font-bold text-sm text-[#252525]">
                {user.name}
              </div>
              <div className="text-[#3E3E3E] text-xs truncate w-[200px]">
                {user.email}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "total_listings",
      header: "Total Listings",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "registration_date",
      header: "Registration date",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "featured_products",
      header: "Featured products",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    // {
    //   accessorKey: "tier_type",
    //   header: "Tier type",
    //   cell: (info) => info.getValue(),
    //   showSort: true,
    // },
    {
      accessorKey: "status",
      header: "Status",
      showSort: true,
       cell: ({ getValue }) => {
        const status = getValue() as TicketRow["status"];
        const baseClasses =
          "!capitalize px-4 py-1 text-xs font-medium border rounded-full inline-block";
        let statusClass = "";

        if (status?.toLowerCase() === "active") {
          statusClass = "text-[#067647] border-2 border-[#067647]";
        } else if (status?.toLowerCase() === "inactive") {
          statusClass = "text-[#B42318] border-2 border-[#D92D20]";
        } else if (status?.toLowerCase() === "pending") {
          statusClass = "text-[#B54708] border-2 border-[#DC6803]";
        } else if (status?.toLowerCase() === "sold") {
          statusClass = "text-[#1570EF] border-2 border-[#1570EF]";
        } else {
          statusClass = "text-gray-500 border-2 border-gray-300";
        }

        return (
          <span className={`${baseClasses} ${statusClass}`}>{status}</span>
        );
      },
    },
  ];

  return (
    <div className="lg:col-span-2 col-span-1 py-2">
      <div className="flex flex-wrap md:flex-nowrap gap-2 items-center justify-between mb-4 w-full">
        <h3 className="text-[#3E3E3E] lg:!text-2xl md:!text-xl !text-lg whitespace-nowrap">
          Newly listed sellers
        </h3>
        <div className="w-full flex gap-2 items-center md:justify-end">
          <Searchbar
            value={searchTerm}
            setValue={(val) => {
              setSearchTerm(val);
            }}
            parentClassName={"max-w-[350px]"}
            placeHolderText="Search by seller name, tier type..."
          />
          <FilterDropdown
            btnText="Status"
            values={options}
            value={status}
            onChange={(val) => setStatus(val)}
          />
        </div>
      </div>
      <TanDataTable
        columns={columns}
        data={data}
        // showSort={false}
        showActions={false}
        clickableColumns={[0]}
        isLoading={isLoading}
        isError={isError}
        // showCheckbox
        onCellClick={(item) => {
          navigate(`/admin/manage-sellers/${item.id}`);
        }}
        // actions={(row) => (
        //   <DropdownActions
        //     onView={() => navigate(`/admin/manage-sellers/${row.id}`)}
        //     customAction={[
        //       {
        //         icon: <RiErrorWarningLine size={18} />,
        //         text: "Warn Seller",
        //       },
        //       {
        //         icon: <LiaUserMinusSolid size={18} />,
        //         text: "Suspend Seller",
        //       },
        //     ]}
        //   />
        // )}
      />
    </div>
  );
};

export default ListedSellerTable;
