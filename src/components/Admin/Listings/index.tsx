import Pagination from "../Pagination";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import DropdownActions from "@components/Admin/TableDropdown/DropDownActions";
import Searchbar from "@components/Admin/Searchbar";
import FilterDropdown from "@components/Admin/FilterDropdown";
import TanDataTable, {
  type CustomColumnDef,
} from "@components/Admin/Data-table/TanDataTable";
import ProfileIcon from "../../../assets/Images/userDummy.png";
import { toast } from "sonner";
import {
  GetCategories,
  GetListings,
} from "@src/api/Services/Admin/ListingServices";
import { getImage } from "@src/utils/GetImageUrl";
import { debounce } from "lodash";
interface ListingRow {
  id: number;
  listing_id: string;
  product_name: { image: string; name: string };
  user: { image: string; name: string; email: string };
  category: string;
  status: string;
}
const Listings = () => {
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState([]);
  const [categoryId, setCategoryId] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalEntries, setTotalEntries] = useState(0);
  const [entriesPerPage] = useState(100);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();
  const [listings, setListings] = useState<ListingRow[]>([]);
  const [visibleCount, setVisibleCount] = useState(20);

  const GetAllListings = async () => {
    try {
      setIsLoading(true);
      setIsError(false);
      const resp = await GetListings({
        search: searchTerm,
        page: currentPage,
        limit: entriesPerPage,
        status,
        categoryId,
      });

      if (resp?.success) {
        setListings(resp?.payload?.records || []);
        setTotalEntries(resp?.payload?.totalRecords || 0);
      } else {
        setIsError(true);
        toast.error(resp?.message || "Failed to fetch listings");
      }
    } catch (error) {
      setIsError(true);
      toast.error("An error occurred while loading listings.");
    } finally {
      setIsLoading(false);
    }
  };
  const GetAllCategories = async () => {
    setIsLoading(true);
    setIsError(false);

    try {
      const resp = await GetCategories();

      if (resp?.success) {
        setCategory(resp?.payload?.records || []);
      } else {
        setIsError(true);
        toast.error(resp?.message || "Failed to fetch listings");
      }
    } catch (error) {
      setIsError(true);
      toast.error("An error occurred while loading listings.");
    } finally {
      setIsLoading(false);
    }
  };

  const categoryOptions = [
    { value: "", label: "All" },
    ...(category?.map((cat: any) => ({
      value: cat?.id,
      label: cat?.name,
    })) || []),
  ];
  const statusOptions = [
    { value: "", label: "All" },
    { value: "Active", label: "Active" },
    { value: "Inactive", label: "Inactive" },
    { value: "Pending", label: "Pending" },
    { value: "Sold", label: "Sold" },
  ];

  const visibleListing = listings?.slice(0, visibleCount);

  const data: ListingRow[] = visibleListing?.map((list: any) => ({
    id: list?.id,
    product_name: {
      image: getImage(list?.images[0]?.image_url, ProfileIcon),
      name: list?.title,
    },
    user: {
      image: getImage(list?.creator?.image, ProfileIcon),
      name: list?.creator?.username,
      email: list?.creator?.email,
    },
    category: list?.category?.name,
    status: list?.status,
  }));
  const columns: CustomColumnDef<ListingRow>[] = [
    {
      accessorKey: "id",
      header: "Listing ID",
      showSort: true,
      cell: ({ getValue }) => {
        const id = getValue() as ListingRow["id"];
        return <div>LST-{id}</div>;
      },
    },
    {
      id: "product_name",
      accessorKey: "product_name",
      header: "Product name",
      accessorFn: (row: any) => row.product_name,
      enableSorting: true,
      cell: ({ getValue }) => {
        const user = getValue() as ListingRow["product_name"];
        return (
          <div className="flex items-center gap-1 py-[2px]">
            <img
              src={user.image}
              alt={user.name}
              className="w-[36px] h-[36px] shrink-0 rounded-sm object-cover"
            />
            <div>
              <div className="font-semibold text-sm text-[#252525] whitespace-nowrap">
                {user.name}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      id: "user",
      accessorKey: "user",
      header: "Seller Name",
      accessorFn: (row: any) => row.user,
      enableSorting: true,
      cell: ({ getValue }) => {
        const user = getValue() as ListingRow["user"];
        return (
          <div className="flex items-center gap-3 py-[2px]">
            <img
              src={user.image}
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
      accessorKey: "category",
      header: "Category",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "status",
      header: "List Status",
      cell: ({ getValue }) => {
        const userStatus = getValue() as ListingRow["status"];
        const baseClasses =
          "!capitalize px-4 py-1 text-xs font-medium border rounded-full inline-block";
        let statusClass = "";

        if (userStatus?.toLowerCase() === "active") {
          statusClass = "text-[#067647] border-2 border-[#067647]";
        } else if (userStatus?.toLowerCase() === "rejected") {
          statusClass = "text-[#B42318] border-2 border-[#D92D20]";
        } else if (userStatus?.toLowerCase() === "pending") {
          statusClass = "text-[#B54708] border-2 border-[#DC6803]";
        } else {
          statusClass = "text-gray-500 border-2 border-gray-300";
        }
        return (
          <>
            <div className={`${baseClasses} ${statusClass}`}>{userStatus}</div>
          </>
        );
      },
      showSort: true,
    },
  ];

  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        setSearchTerm(value);
        setCurrentPage(1);
      }, 500),
    [],
  );

  useEffect(() => {
    GetAllListings();
    GetAllCategories();
    setVisibleCount(20);
  }, [searchTerm, currentPage, status, categoryId]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && visibleCount < listings?.length) {
          setVisibleCount((prev) => Math.min(prev + 20, listings?.length));
        }
      },
      { threshold: 1 },
    );

    const loader = document.getElementById("scroll-loader");
    if (loader) observer.observe(loader);

    return () => {
      if (loader) observer.unobserve(loader);
    };
  }, [visibleCount, listings?.length]);

  return (
    <div>
      <div className="lg:col-span-2 col-span-1 py-2">
        <div className="flex gap-2 flex-wrap md:flex-nowrap items-center justify-between mb-4 w-full">
          <h3 className="text-[#3E3E3E] lg:!text-2xl md:!text-xl !text-lg whitespace-nowrap">
            Manage Listing
          </h3>

          <div className="w-full flex gap-2 items-center md:justify-end md:flex-nowrap flex-wrap">
            <Searchbar
              value={searchText}
              setValue={(val: string) => {
                debouncedSearch(val);
                setSearchText(val);
              }}
              parentClassName={"max-w-[350px]"}
              placeHolderText="Search by title, category, seller name.."
            />
            <FilterDropdown
              btnText="Category"
              values={categoryOptions}
              value={categoryId}
              onChange={(val: any) => {
                setCategoryId(Number(val));
                setCurrentPage(1);
              }}
            />
            <FilterDropdown
              btnText="Status"
              values={statusOptions}
              value={status}
              onChange={(val: any) => setStatus(val)}
            />
          </div>
        </div>
        <TanDataTable
          columns={columns}
          data={data}
          showActions={true}
          clickableColumns={[0, 1]}
          onCellClick={(item) => {
            navigate(`/admin/manage-listings/${item.id}`);
          }}
          actions={(row) => (
            <DropdownActions
              onView={() => navigate(`/admin/manage-listings/${row.id}`)}
            />
          )}
          isLoading={isLoading}
          isError={isError}
        />
      </div>
      {visibleCount < listings?.length && (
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

export default Listings;
