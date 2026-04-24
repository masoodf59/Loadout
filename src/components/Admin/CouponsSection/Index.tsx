import Pagination from "../Pagination";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DropdownActions from "@components/Admin/TableDropdown/DropDownActions";
import TanDataTable, {
  type CustomColumnDef,
} from "@components/Admin/Data-table/TanDataTable";
import { toast } from "sonner";
import {
  DeleteCouponApi,
  GetAllCoupnsList,
} from "@src/api/Services/Admin/CouponsServices";
import { fetchPaymentPlans } from "@src/api/Services/PlanServices";
import { GetAllUsers } from "@src/api/Services/Admin/SellerServices";
import { formatDate } from "date-fns";
interface ListingRow {
  id: number;
  title: string;
  type: string;
  discountedAmount: number;
  time: number;
  is_active: boolean;
  plans: any;
  usersData: any;
  startDate: any;
  endDate: any;
}
const CouponsSection = () => {
  const [status, setStatus] = useState("");
  const [categoryId, setCategoryId] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalEntries, setTotalEntries] = useState(0);
  const [entriesPerPage] = useState(100);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const [listings, setListings] = useState<ListingRow[]>([]);
  const [visibleCount, setVisibleCount] = useState(20);
  const [plans, setPlans] = useState([]);
  const [users, setUsers] = useState([]);

  const GetAllCouponsListings = async () => {
    try {
      setIsLoading(true);
      setIsError(false);
      const resp = await GetAllCoupnsList();
      console.log(resp, "dfgkhfkljhklgjgkl");
      if (resp?.success) {
        setListings(resp?.payload?.records || []);
        setTotalEntries(resp?.payload?.total || 0);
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

  const FetchAllPlansList = useCallback(async () => {
    try {
      const resp = await fetchPaymentPlans("");
      if (resp?.success === true) {
        const newData = resp?.payload?.records?.map((val: any) => {
          return {
            label: val?.name,
            value: Number(val?.id),
          };
        });
        setPlans(newData);
      }
    } catch (error: any) {
      console.log(error);
    }
  }, []);

  const GetAllSellers = async () => {
    try {
      const resp = await GetAllUsers({
        search: "",
        page: 1,
        limit: 100,
        status: "",
      });

      if (resp?.success) {
        const newData = resp?.payload?.records?.map((val: any) => {
          return {
            label: val?.username,
            value: val?.id,
          };
        });
        setUsers(newData || []);
      } else {
        toast.error(resp?.message || "Failed to fetch sellers");
      }
    } catch (error) {
      toast.error("An error occurred while loading sellers.");
    }
  };

  const visibleListing = listings?.slice(0, visibleCount);

  const data: ListingRow[] = visibleListing?.map((list: any) => ({
    id: list?.id,
    title: list?.code,
    type: list?.type,
    discountedAmount: list?.value,
    limit: list?.usage_limit,
    time: list?.usage_limit,
    is_active: list?.is_active,
    plans: list?.applies_to_plans,
    usersData: list?.for_any === true ? "Any" : list?.applies_to_user_id,
    startDate: list?.start_date,
    endDate: list?.end_date,
  }));
  const columns: CustomColumnDef<ListingRow>[] = [
    {
      accessorKey: "id",
      header: "Coupons ID",
      showSort: true,
      cell: ({ getValue }) => {
        const id = getValue() as ListingRow["id"];
        return <div>COU-{id}</div>;
      },
    },

    {
      accessorKey: "title",
      header: "Title",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "discountedAmount",
      header: "Discounted Amount",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "limit",
      header: "Limit",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      id: "is_active",
      accessorKey: "is_active",
      header: "Active",
      accessorFn: (row: any) => row.is_active,
      enableSorting: true,
      cell: ({ getValue }) => {
        const user = getValue() as ListingRow["is_active"];
        return (
          <div className="flex items-center gap-1 py-[2px]">
            <div className="font-semibold text-sm text-[#252525] whitespace-nowrap">
              {user === true ? (
                <p className="px-3 py-1 rounded-full bg-green-700 text-white">
                  True
                </p>
              ) : (
                <p className="px-3 py-1 rounded-full bg-red-700 text-white">
                  False
                </p>
              )}
            </div>
          </div>
        );
      },
    },

    {
      id: "plans",
      accessorKey: "plans",
      header: "Plans",
      accessorFn: (row: any) => row.plans,
      enableSorting: true,
      cell: ({ getValue }) => {
        const plansList = getValue() as ListingRow["plans"];
        const filteredPlans = plans.filter((plan: any) =>
          plansList?.includes(plan.value),
        );

        return (
          <>
            <div className="flex items-center flex-wrap gap-1 py-[2px]">
              {filteredPlans.map((plan: any) => (
                <span
                  key={plan.id}
                  className="px-2 py-1 text-xs bg-gray-200 rounded"
                >
                  {plan.label}
                </span>
              ))}
            </div>
          </>
        );
      },
    },
    {
      id: "usersData",
      accessorKey: "usersData",
      header: "Users",
      accessorFn: (row: any) => row.usersData,
      enableSorting: true,
      cell: ({ getValue }) => {
        const userList = getValue() as ListingRow["usersData"];
        console.log(userList, "djkfhgkljfkljhklgfjhklg");
        const filteredUsers = users?.filter(
          (val: any) => Number(val?.value) === Number(userList),
        );

        return (
          <>
            <div className="flex items-center flex-wrap gap-1 py-[2px]">
              {userList === "Any"
                ? "Any"
                : filteredUsers?.map((val: any) => {
                    return <span>{val?.label}</span>;
                  })}
            </div>
          </>
        );
      },
    },
    {
      id: "startDate",
      accessorKey: "startDate",
      header: "Start Date",
      accessorFn: (row: any) => row.startDate,
      enableSorting: true,
      cell: ({ getValue }) => {
        const startDateData = getValue() as ListingRow["startDate"];

        return (
          <>
            <div className="flex items-center flex-wrap gap-1 py-[2px]">
              <p>{formatDate(startDateData, "dd-MM-yyyy")}</p>
            </div>
          </>
        );
      },
    },
    {
      id: "endDate",
      accessorKey: "endDate",
      header: "End Date",
      accessorFn: (row: any) => row.endDate,
      enableSorting: true,
      cell: ({ getValue }) => {
        const endDataData = getValue() as ListingRow["endDate"];

        return (
          <>
            <div className="flex items-center flex-wrap gap-1 py-[2px]">
              <p>{formatDate(endDataData, "dd-MM-yyyy")}</p>
            </div>
          </>
        );
      },
    },
  ];

  const handleDelete = async (id: any) => {
    try {
      const resp = await DeleteCouponApi(id);
      if (resp?.success) {
        toast.success("Coupon delete successfully");
        GetAllCouponsListings();
      }
    } catch (error: any) {
      const errorMessage = error?.data?.message
        ? error?.data?.message
        : error?.message;
      toast.error(errorMessage || "Coupon not delete try again");
    }
  };

  useEffect(() => {
    GetAllCouponsListings();
    FetchAllPlansList();
    GetAllSellers();
    setVisibleCount(20);
  }, []);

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
            Coupons List
          </h3>

          <button
            onClick={() => navigate("/admin/add-coupon")}
            className="bg-[#8B6A3A] text-white px-5 py-3 text-md font-medium rounded-sm hover:bg-brown-800 transition cursor-pointer"
          >
            Add Coupon
          </button>
        </div>
        <TanDataTable
          columns={columns}
          data={data}
          showActions={true}
          clickableColumns={[0, 1]}
          actions={(row) => (
            <DropdownActions
              onEdit={() => navigate(`/admin/edit-coupon/${row.id}`)}
              onDelete={() => handleDelete(row?.id)}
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

export default CouponsSection;
