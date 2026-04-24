import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TanDataTable, {
  type CustomColumnDef,
} from "@components/Admin/Data-table/TanDataTable";
import Searchbar from "@components/Admin/Searchbar";
import FilterDropdown from "@components/Admin/FilterDropdown";
import { toast } from "sonner";
import { GetSupport } from "@src/api/Services/Admin/SupportServices";
import Pagination from "../Pagination";

interface TicketRow {
  id: number;
  ticket_id: string;
  subject: string;
  category: string;
  status: string;
  created_date: string;
  last_updated: string;
  created_at?: string;
  updated_at?: string;
}
const Tickets = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalEntries, setTotalEntries] = useState(0);
  const [entriesPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [tickets, setTickets] = useState<TicketRow[]>([]);
  const GetAlltickets = async () => {
    setIsLoading(true);
    setIsError(false);

    try {
      const resp = await GetSupport({
        search: searchTerm,
        page: currentPage,
        limit: entriesPerPage,
        status,
      });

      if (resp?.success) {
        setTickets(resp?.payload?.records || []);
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

  useEffect(() => {
    GetAlltickets();
  }, [searchTerm, currentPage, status]);

  const statusOptions = [
    { value: "", label: "All" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
    { value: "inprogress", label: "In Progress" },
  ];

  const data: TicketRow[] =
    tickets?.map((ticket) => ({
      ticket_id: ticket?.id,
      subject: ticket?.subject,
      category: ticket?.category,
      status: ticket?.status,
      created_date: ticket?.created_at?.slice(0, 10),
      last_updated: ticket?.updated_at?.slice(0, 10),
    })) ?? [];
  const columns: CustomColumnDef<TicketRow>[] = [
    {
      accessorKey: "ticket_id",
      header: "Ticket ID",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "subject",
      header: "Subject",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "category",
      header: "Category",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue() as TicketRow["status"];
        const baseClasses =
          "capitalize px-4 py-1 text-xs font-medium border rounded-full inline-block";
        let statusClass = "";

        if (status?.toLowerCase() === "approved") {
          statusClass = "text-[#067647] border-2 border-[#067647]";
        } else if (status?.toLowerCase() === "rejected") {
          statusClass = "text-[#B42318] border-2 border-[#D92D20]";
        } else if (status?.toLowerCase() === "in progress") {
          statusClass = "text-[#B54708] border-2 border-[#DC6803]";
        } else if (status?.toLowerCase() === "open") {
          statusClass = "text-[#1570EF] border-2 border-[#1570EF]";
        } else {
          statusClass = "text-gray-500 border-2 border-gray-300";
        }

        return (
          <span className={`${baseClasses} ${statusClass}`}>{status}</span>
        );
      },
    },
    {
      accessorKey: "created_date",
      header: "Created Date",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "last_updated",
      header: "Last Updated",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      id: "actions",
      header: "Actions",
      showSort: false,
      cell: ({ row }) => {
        return (
          <span
            className="text-[#005BE0] cursor-pointer"
            onClick={() =>
              navigate(`/admin/ticket/${row?.original?.ticket_id}`)
            }
          >
            View/Reply
          </span>
        );
      },
    },
  ];

  return (
    <div className="lg:col-span-2 col-span-1 py-2">
      <div className="flex gap-2 flex-wrap md:flex-nowrap items-center justify-between mb-4 w-full">
        <h3 className="text-[#3E3E3E] lg:!text-2xl md:!text-xl !text-lg whitespace-nowrap">
          All Support Tickets
        </h3>
        <div className="w-full flex gap-2 items-center sm:flex-nowrap flex-wrap md:justify-end">
          <Searchbar
            value={searchTerm}
            setValue={(val) => {
              setSearchTerm(val);
              setCurrentPage(1);
            }}
            parentClassName={"max-w-[350px]"}
            placeHolderText="Search by Ticket ID or Subject"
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
        // showSort={false}
        // clickableColumns={[0]}
        // showCheckbox
        // onCellClick={(item) => {
        //   navigate(`/whispers/${item.id}`);
        // }}
        isLoading={isLoading}
        isError={isError}
      />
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

export default Tickets;
