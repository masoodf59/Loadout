// import Pagination from "../Pagination";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import DropdownActions from "@components/Admin/TableDropdown/DropDownActions";
import Searchbar from "@components/Admin/Searchbar";
import TanDataTable, {
  type CustomColumnDef,
} from "@components/Admin/Data-table/TanDataTable";

import Pagination from "@src/components/Admin/Pagination";
import { GetTransactionHistory } from "@src/api/Services/PlanServices";
import useUserStore from "@src/components/Store/UseAuthStore";
import { toast } from "sonner";
import ProductBumpsHistory from "./ProductBumpsHistory";
import { format, parse } from "date-fns";
interface ListingRow {
  plan_name: any;
  activation_date: string;
  discount?: number;
  amount: string;
  status: string;
  created_at: any;
}
const TransactionHistory = () => {
  const { user } = useUserStore();
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalEntries, setTotalEntries] = useState(0);
  const [entriesPerPage] = useState(100);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const [listings, setListings] = useState<ListingRow[]>([]);
  const [visibleCount, setVisibleCount] = useState(20);
  const [tabs, setTabs] = useState("plan");

  const GetUserTransaction = async () => {
    try {
      const resp = await GetTransactionHistory(user?.id);

      if (resp) {
        const newData = resp?.green_subscriptions?.map((val: any) => {
          return {
            plan_name: val?.plan?.name,
            amount: val?.plan?.price,
            status: val?.status,
            discount: val?.plan?.discount,
            created_at: val?.created_at,
          };
        });
        setListings(newData);
      }
    } catch (error: any) {
      const errorMessage = error?.data?.message
        ? error?.data?.message
        : error?.message;
      toast.error(errorMessage);
    }
  };

  const columns: CustomColumnDef<ListingRow>[] = [
    {
      accessorKey: "plan_name",
      header: "Type",
      showSort: true,
      cell: ({ getValue }) => {
        const plan = getValue() as ListingRow["plan_name"];
        return <div>{plan}</div>;
      },
    },

    {
      id: "amount",
      accessorKey: "amount",
      header: "Amount",
      accessorFn: (row: any) => row.amount,
      enableSorting: true,
      cell: ({ getValue }) => {
        const amount = getValue() as ListingRow["amount"];
        return <p>$ {amount}.00</p>;
      },
    },
    {
      id: "discount",
      accessorKey: "Discount",
      header: "Discount",
      accessorFn: (row: any) => row.discount,
      enableSorting: true,
      cell: ({ getValue }) => {
        const discount = getValue() as ListingRow["discount"];
        return <p>{discount || 0}.00</p>;
      },
    },

    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const userStatus = getValue() as ListingRow["status"];
        const baseClasses =
          "!capitalize px-4 py-1 text-xs font-medium border rounded-full inline-block";
        let statusClass = "";

        if (userStatus?.toLowerCase() === "active") {
          statusClass = "text-[#067647] border-2 border-[#067647]";
        } else {
          statusClass = "text-red-600 border-2 border-red-600";
        }
        return (
          <>
            <div className={`${baseClasses} ${statusClass}`}>{userStatus}</div>
          </>
        );
      },
      showSort: true,
    },
    {
      id: "created_at",
      accessorKey: "created_at",
      header: "Created At",
      accessorFn: (row: any) => row?.created_at,
      enableSorting: true,
      cell: ({ getValue }) => {
        const date = getValue() as ListingRow["created_at"];
        const formattedDate = format(new Date(date), "dd-MM-yyyy");
        const time = format(new Date(date), "hh:mm a");
        return (
          <p>
            {formattedDate || ""} {time}
          </p>
        );
      },
    },
  ];

  const filterData = useMemo(() => {
    if (!searchTerm) return listings ?? [];

    return (
      listings?.filter((val: any) =>
        val?.plan_name?.toLowerCase().includes(searchTerm.toLowerCase()),
      ) ?? []
    );
  }, [listings, searchTerm]);

  useEffect(() => {
    GetUserTransaction();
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
    <div className="container m-10">
      <div className="lg:col-span-2 col-span-1 py-2 ">
        <div className="flex gap-2 flex-wrap md:flex-nowrap items-center justify-between mb-4 w-full">
          <h3 className="text-[#3E3E3E] lg:!text-3xl md:!text-xl !text-lg whitespace-nowrap">
            Transaction History
          </h3>

          <div className="w-full flex gap-2 items-center md:justify-end md:flex-nowrap flex-wrap">
            <Searchbar
              value={searchTerm}
              setValue={(val) => {
                setSearchTerm(val);
                setCurrentPage(1);
              }}
              parentClassName={"max-w-[350px]"}
              placeHolderText="Search by plan name"
            />
          </div>
        </div>
        <div className="max-w-xl mx-auto mb-10">
          <div className="flex items-center bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
            <button
              type="button"
              onClick={() => setTabs("plan")}
              className={`flex-1 h-10 text-sm font-medium transition-all duration-200 cursor-pointer
      ${
        tabs === "plan"
          ? "bg-[var(--color-bg-yellow)] text-black"
          : "bg-white text-gray-600 hover:bg-gray-100"
      }`}
            >
              Plan History
            </button>

            <button
              type="button"
              onClick={() => setTabs("bump")}
              className={`flex-1 h-10 text-sm font-medium transition-all duration-200 cursor-pointer
      ${
        tabs === "bump"
          ? "bg-[var(--color-bg-yellow)] text-black"
          : "bg-white text-gray-600 hover:bg-gray-100"
      }`}
            >
              Listing History
            </button>
          </div>
        </div>
        {tabs === "plan" ? (
          <>
            <TanDataTable
              columns={columns}
              data={filterData}
              showActions={false}
              clickableColumns={[0, 1]}
              className="shadow"
              isLoading={isLoading}
              isError={isError}
            />
          </>
        ) : (
          <ProductBumpsHistory searchTerm={searchTerm} />
        )}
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

export default TransactionHistory;
