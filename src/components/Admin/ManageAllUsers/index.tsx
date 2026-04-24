import Pagination from "../Pagination";
import FilterDropdown from "../FilterDropdown";
import DateInput from "../InputField/DateInput";
import Searchbar from "../Searchbar";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { CustomColumnDef } from "../Data-table/TanDataTable";
import {
  GetAllUsers,
  GetSellers,
} from "@src/api/Services/Admin/SellerServices";
import { toast } from "sonner";
import ProfileIcon from "../../../assets/Images/userDummy.png";
import { getImage } from "@src/utils/GetImageUrl";
import DropdownActions from "../TableDropdown/DropDownActions";
import TanDataTable from "../Data-table/TanDataTable";
import { LiaUserMinusSolid } from "react-icons/lia";
import AdminRating from "../Rating/Rating";
import { updateUserStatusData } from "@src/api/Services/Admin/ProfileSevices";
import { debounce } from "lodash";

interface SellerTableProps {
  id: number;
  image?: string;
  username?: string;
  email?: string;
  joining_date?: string;
  activeProductsCount?: number;
  rating?: number;
  reviews?: number;
  status?: string;
  featuredProductsCount?: string;
  is_baned?: boolean;
}

interface SellerRow {
  id: number;
  user: {
    image?: string;
    name: string;
    email: string;
  };
  joining_date: string;
  total_listings: string;
  is_baned?: boolean;
  ratings: [React.ReactNode, string | number];
  reviews: string;
  status: string;
  promotions: string;
}

const AllUsers: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [status, setStatus] = useState("");
  const [selectDate, setSelectDate] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalEntries, setTotalEntries] = useState(0);
  const [entriesPerPage] = useState(20);
  const navigate = useNavigate();
  const [sellers, setSellers] = useState<SellerTableProps[]>([]);
  const [visibleCount, setVisibleCount] = useState(10);
  const [searchText, setSearchText] = useState("");

  const GetAllSellers = async () => {
    setIsLoading(true);
    setIsError(false);

    try {
      const resp = await GetAllUsers({
        search: searchTerm,
        page: currentPage,
        limit: entriesPerPage,
        status,
      });

      if (resp?.success) {
        setSellers(resp?.payload?.records || []);
        setTotalEntries(resp?.payload?.totalRecords || 0);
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

  const options = [
    { value: "", label: "All" },
    { value: "Pending", label: "Pending" },
    { value: "Active", label: "Active" },
    { value: "Inactive", label: "Inactive" },
  ];

  const visibleSellers = sellers.slice(0, visibleCount);

  const data: SellerRow[] = visibleSellers?.map((seller) => ({
    id: seller.id,
    user: {
      image: seller.image,
      name: seller.username ?? "Unknown",
      email: seller.email ?? "No email",
    },
    is_baned: seller?.is_baned,
    joining_date: seller.joining_date?.slice(0, 10) ?? "",
    total_listings: seller.activeProductsCount?.toString() ?? "0",
    ratings: [
      <AdminRating key={seller.id} count={seller.rating ?? 0} />,
      seller.rating?.toFixed(1) ?? "0.0",
    ],
    reviews: seller.reviews?.toString() ?? "0",
    status: seller.status ?? "Unverified",
    promotions: seller.featuredProductsCount?.toString() ?? "0",
  }));
  const columns: CustomColumnDef<SellerRow>[] = [
    {
      accessorKey: "id",
      header: "S ID",
      showSort: true,
      cell: ({ getValue }) => {
        const id = getValue() as number;
        return <div>Slr-{id}</div>;
      },
    },
    {
      id: "user",
      accessorKey: "user",
      header: "Seller Name",
      accessorFn: (row: any) => row.user,
      enableSorting: true,
      cell: ({ getValue }) => {
        const user = getValue() as SellerRow["user"];
        return (
          <div className="flex items-center gap-3 py-[2px]">
            <img
              src={getImage(user.image, ProfileIcon)}
              alt={user.name}
              className="w-[36px] h-[36px] shrink-0 rounded-full object-cover"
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
      accessorKey: "joining_date",
      header: "Joining Date",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "total_listings",
      header: "Total Listings",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "ratings",
      header: "Ratings",
      showSort: true,
      cell: ({ getValue }) => {
        const ratings = getValue() as SellerRow["ratings"];
        return (
          <div className="flex items-center gap-1 py-[2px]">
            <span className="text-yellow-300">{ratings[0]}</span>
            <span>{ratings[1]}</span>
          </div>
        );
      },
    },
    {
      accessorKey: "reviews",
      header: "Reviews",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "status",
      header: "Status",
      showSort: true,
      cell: ({ getValue }) => {
        const status = (getValue() as string)?.toLowerCase();
        const baseClasses =
          "!capitalize px-4 py-1 text-xs font-medium border rounded-full inline-block";
        let statusClass = "";

        if (status === "active") {
          statusClass = "text-[#067647] border-2 border-[#067647]";
        } else if (status === "inactive") {
          statusClass = "text-[#B42318] border-2 border-[#D92D20]";
        } else if (status === "pending") {
          statusClass = "text-[#B54708] border-2 border-[#DC6803]";
        } else if (status === "sold") {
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

  const handleActivateUser = async (id: number) => {
    try {
      const payload = { is_baned: false };
      const resp = await updateUserStatusData(id, payload);
      if (resp.success) {
        toast.success("User activated successfully");
        GetAllSellers();
      }
    } catch (error) {
      toast.error("Failed to activate user");
    }
  };

  const handleSuspendUser = async (id: number) => {
    try {
      const payload = { is_baned: true };
      const resp = await updateUserStatusData(id, payload);
      if (resp.success) {
        toast.success("Account suspended successfully");
        GetAllSellers();
      }
    } catch (error) {
      toast.error("Failed to suspend user");
    }
  };

  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        setSearchTerm(value);
        setCurrentPage(1);
      }, 500),
    [],
  );

  useEffect(() => {
    GetAllSellers();
    setVisibleCount(10);
  }, [searchTerm, currentPage, status, selectDate]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && visibleCount < sellers.length) {
          setVisibleCount((prev) => Math.min(prev + 20, sellers.length));
        }
      },
      { threshold: 1 },
    );

    const loader = document.getElementById("scroll-loader");
    if (loader) observer.observe(loader);

    return () => {
      if (loader) observer.unobserve(loader);
    };
  }, [visibleCount, sellers.length]);

  return (
    <div>
      <div className="flex gap-2 flex-wrap md:flex-nowrap items-center justify-between mb-4 w-full">
        <h3 className="text-[#3E3E3E] lg:!text-2xl md:!text-xl !text-lg whitespace-nowrap">
          Manage All Users
        </h3>
        <div className="w-full flex gap-2 items-center flex-wrap md:flex-nowrap md:justify-end">
          <Searchbar
            value={searchText}
            setValue={(val: string) => {
              debouncedSearch(val);
              setSearchText(val);
            }}
            parentClassName="max-w-[350px]"
            placeHolderText="Search by user name ..."
          />
          <FilterDropdown
            btnText="Status"
            values={options}
            value={status}
            onChange={(val) => setStatus(String(val))}
          />
        </div>
      </div>

      <div className="lg:col-span-2 col-span-1 py-2">
        <TanDataTable
          columns={columns}
          data={data}
          showActions={true}
          clickableColumns={[0, 1]}
          onCellClick={(item: SellerRow) => {
            navigate(`/admin/manage-sellers/${item.id}`);
          }}
          actions={(row: SellerRow) => {
            const isActive = row.is_baned === true;
            return (
              <DropdownActions
                onView={() => navigate(`/admin/manage-sellers/${row.id}`)}
                customAction={[
                  {
                    icon: <LiaUserMinusSolid size={18} />,
                    text: !isActive ? "Suspend Account" : "Activate Account",
                    onClick: () => {
                      if (!isActive) {
                        handleSuspendUser(row.id);
                      } else {
                        handleActivateUser(row.id);
                      }
                    },
                  },
                ]}
              />
            );
          }}
          isLoading={isLoading}
          isError={isError}
        />
      </div>
      {visibleCount < sellers.length && (
        <div
          id="scroll-loader"
          className="h-10 flex justify-center items-center"
        >
          <span className="text-sm text-gray-500">Loading more...</span>
        </div>
      )}

      {totalEntries > 0 && (
        <Pagination
          totalEntries={totalEntries}
          entriesPerPage={entriesPerPage}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}
    </div>
  );
};

export default AllUsers;
