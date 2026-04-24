import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Searchbar from "../Searchbar";
import FilterDropdown from "../FilterDropdown";
import Stats from "../Dashboard/Stats";
import DollarIcon from "../../../assets/Admin/Icons/dollar-square.svg";
import ShoppinCart from "../../../assets/Admin/Icons/shopping-cart.svg";
import CardTick from "../../../assets/Admin/Icons/card-tick.svg";
import StripeIcon from "../../../assets/Admin/Icons/stripe.svg";
import type { CustomColumnDef } from "../Data-table/TanDataTable";
import TanDataTable from "../Data-table/TanDataTable";
import {
  getPaidListing,
  getPaymentSumary,
} from "@src/api/Services/PlanServices";
import { getImage } from "@src/utils/GetImageUrl";
import { DummyUser } from "@src/components/Global/Icon";
import { format } from "date-fns";
import Pagination from "../Pagination";

interface TransactionRow {
  id: number;
  order_id: string;
  user: {
    image: string;
    name: string;
    email: string;
  };
  tier_type: string;
  amount: string;
  duration: string;
  purchase_date: string;
  payment_type: string;
  actions: string;
}
const Transactions: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const [plans, setPlans] = useState<any>(null);
  const [paidListing, setPaidListing] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [totalEntries, setTotalEntries] = useState(0);
  const [entriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const FetchAllPlansList = async () => {
    try {
      setLoading(true);
      const resp = await getPaymentSumary();
      if (resp?.success === true) {
        setPlans(resp?.payload);

        setLoading(false);
      }
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };
  const FetchAllPaidListing = async () => {
    try {
      setLoading(true);
      const resp = await getPaidListing();
      if (resp?.success === true) {
        const records = resp?.payload?.records?.map((item: any) => ({
          id: item?.user_id,
          order_id: item?.id || item?.id || "N/A",
          user: {
            image: getImage(item?.user?.image, DummyUser),
            name: item?.user?.username || item?.user?.username || "N/A",
            email: item?.user?.email || "N/A",
          },
          tier_type: item?.plan?.name || "N/A",
          amount: item?.plan?.price || 0,
          duration: item?.end_date
            ? format(new Date(item?.end_date), "dd-MM-yyyy")
            : "Yearly",
          purchase_date: item?.created_at
            ? format(new Date(item?.created_at), "dd-MM-yyyy")
            : "N/A",
          payment_type: StripeIcon,
          actions: "View Details",
        }));
        setPaidListing(records || []);
        setTotalEntries(resp?.payload?.totalRecords || 0);
      }
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const columns: CustomColumnDef<TransactionRow>[] = [
    {
      accessorKey: "order_id",
      header: "Order / Purchase  ID",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      id: "user",
      accessorKey: "user",
      header: "Seller Name",
      accessorFn: (row: any) => row.user,
      enableSorting: true,
      cell: ({ getValue }) => {
        const user = getValue() as TransactionRow["user"];
        return (
          <div className="flex items-center gap-3 py-[2px]">
            <img
              src={user?.image}
              alt={user?.name}
              className="w-[36px] h-[36px] rounded-full object-cover"
            />
            <div>
              <div className="font-bold text-sm text-[#252525]">
                {user?.name}
              </div>
              <div className="text-[#3E3E3E] text-xs truncate w-[200px]">
                {user?.email}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "tier_type",
      header: "Tier type",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "amount",
      header: "Amount",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "duration",
      header: "Duration",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "purchase_date",
      header: "Purchase date",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "payment_type",
      header: "Payment type",
      showSort: true,
      cell: ({ getValue }) => {
        const img = getValue() as TransactionRow["payment_type"];
        return <img src={img} alt="payment" />;
      },
    },
    {
      accessorKey: "actions",
      header: "Actions",
      showSort: false,
      cell: ({ row }) => {
        return (
          <span
            className="text-[#005BE0] cursor-pointer"
            onClick={() => navigate(`/admin/transaction/${row.original.id}`)}
          >
            View details
          </span>
        );
      },
    },
  ];
  const data = [
    {
      icon: DollarIcon,
      count: plans?.totalRevenue,
      desc: "Revenue this month",
    },
    {
      icon: CardTick,
      count: plans?.totalAddons,
      desc: "Bumps payment recieved",
    },
    {
      icon: ShoppinCart,
      count: plans?.totalActiveSubs,
      desc: "Listing fees recieved",
    },
  ];
  const filteredData = paidListing?.filter((item: any) => {
    const matchSearch = item?.user?.name
      ?.toLowerCase()
      ?.includes(searchTerm?.toLowerCase());
    return matchSearch;
  });
  useEffect(() => {
    FetchAllPlansList();
    FetchAllPaidListing();
  }, []);
  return (
    <div>
      <div className="flex flex-wrap md:flex-nowrap items-center justify-between mb-5 w-full">
        <h3 className="text-[#3E3E3E] lg:!text-2xl md:!text-xl !text-lg whitespace-nowrap">
          Platform fee
        </h3>
        {paidListing?.length > 0 && (
          <div className="w-full flex gap-2 items-center md:justify-end">
            <Searchbar
              value={searchTerm}
              setValue={(val) => {
                setSearchTerm(val);
              }}
              parentClassName={"max-w-[350px]"}
              placeHolderText="Search by order ID, tier, seller name.."
            />
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 bg-white rounded-[10px] mb-5">
        <Stats data={data} loading={loading} />
      </div>
      <div className="lg:col-span-2 col-span-1 py-2">
        <TanDataTable
          columns={columns}
          data={filteredData}
          showCheckbox
          isLoading={loading}
        />
      </div>
      <Pagination
        totalEntries={totalEntries || 0}
        entriesPerPage={entriesPerPage || 0}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default Transactions;
