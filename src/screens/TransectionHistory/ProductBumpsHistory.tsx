// import Pagination from "../Pagination";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import DropdownActions from "@components/Admin/TableDropdown/DropDownActions";
import Searchbar from "@components/Admin/Searchbar";
import TanDataTable, {
  type CustomColumnDef,
} from "@components/Admin/Data-table/TanDataTable";

import Pagination from "@src/components/Admin/Pagination";
import {
  GetBumpsHistory,
  GetTransactionHistory,
} from "@src/api/Services/PlanServices";
import useUserStore from "@src/components/Store/UseAuthStore";
import { toast } from "sonner";
import { format, formatDate } from "date-fns";
interface ListingRow {
  plan_name: any;
  activation_date: string;
  discount?: number;
  amount: string;
  status: string;
  bank_name: string;
  add_on: any;
  verification_status: string;
  created_at: any;
}
const ProductBumpsHistory = ({ searchTerm }: any) => {
  const { user } = useUserStore();
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalEntries, setTotalEntries] = useState(0);
  const [entriesPerPage] = useState(100);
  const navigate = useNavigate();
  const [listings, setListings] = useState<ListingRow[]>([]);
  const [visibleCount, setVisibleCount] = useState(20);
  const [tabs, setTabs] = useState("plan");

  const GetUserTransaction = async () => {
    try {
      const resp = await GetBumpsHistory();
      if (resp) {
        const newData = resp?.payload?.records?.map((val: any) => {
          return {
            amount: val?.amount,
            bank_name: val?.bank_name,
            status: val?.status,
            add_on: val?.add?.title,
            created_at: val?.created_at,
            verification_status: val?.verification_status,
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
      accessorKey: "bank_name",
      header: "Bank Name",
      showSort: true,
      cell: ({ getValue }) => {
        const plan = getValue() as ListingRow["bank_name"];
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
      id: "add_on",
      accessorKey: "add_on",
      header: "Add On Price",
      accessorFn: (row: any) => row.amount,
      enableSorting: true,
      cell: ({ getValue }) => {
        const amount = getValue() as ListingRow["add_on"];
        return <p>$ {amount}.00</p>;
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

        if (userStatus?.toLowerCase() === "authorized") {
          statusClass = "text-[#067647] border-2 border-[#067647]";
        } else if (userStatus === "pending_verification") {
          statusClass = "text-blue-600 border-2 border-blue-600";
        } else if (userStatus === "failed") {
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
      accessorKey: "verification_status",
      header: "Verification Status",
      cell: ({ getValue }) => {
        const userStatus = getValue() as ListingRow["verification_status"];
        const baseClasses =
          "!capitalize px-4 py-1 text-xs font-medium border rounded-full inline-block";
        let statusClass = "";

        if (userStatus?.toLowerCase() === "failed") {
          statusClass = "text-red-600 border-2 border-red-600";
        } else if (userStatus === "passed") {
          statusClass = "text-green-600 border-2 border-green-600";
        } else if (userStatus === "rejected") {
          statusClass = "text-red-600 border-2 border-red-600";
        } else {
          statusClass = "text-blue-600 border-2 border-blue-600";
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
      accessorFn: (row: any) => row.amount,
      enableSorting: true,
      cell: ({ getValue }) => {
        const date = getValue() as ListingRow["created_at"];
        const time = format(new Date(date), "hh:mm a");
        return (
          <p>
            {format(new Date(date), "dd-MM-yyyy")} {time}
          </p>
        );
      },
    },
  ];

  const filterData = useMemo(() => {
    if (!searchTerm) return listings ?? [];

    return (
      listings?.filter((val: any) =>
        val?.bank_name?.toLowerCase().includes(searchTerm.toLowerCase()),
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
        <TanDataTable
          columns={columns}
          data={filterData}
          showActions={false}
          clickableColumns={[0, 1]}
          className="shadow"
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

export default ProductBumpsHistory;
