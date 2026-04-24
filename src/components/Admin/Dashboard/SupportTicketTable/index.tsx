import { useNavigate } from "react-router-dom";
import TanDataTable, {
  type CustomColumnDef,
} from "@components/Admin/Data-table/TanDataTable";
import FilterDropdown from "@components/Admin/FilterDropdown";
import ProfileIcon from "../../../../assets/Images/userDummy.png";
import { useEffect, useState } from "react";
import { GetDashboardSupport } from "@src/api/Services/Admin/DashboardServices";
import { toast } from "sonner";
import { getImage } from "@src/utils/GetImageUrl";
interface SupporTableProps {
  id: number | string;
  user: {
    file: string;
    name: string;
    email: string;
  };
  issue_date: string;
  ticket_no: string;
  status: string;
}
const SupportTicketTable = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [entriesPerPage] = useState(10);
  const [tickets, setTickets] = useState<SupporTableProps[]>([]);
  const GetAlltickets = async () => {
    setIsLoading(true);
    setIsError(false);

    try {
      const resp = await GetDashboardSupport({
        status,
      });

      if (resp?.success) {
        setTickets(resp?.payload?.records || []);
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
  }, [status]);

  const statusOptions = [
    { value: "", label: "All" },
    { value: "Resolved", label: "Resolved" },
    { value: "Rejected", label: "Rejected" },
    { value: "In Progress", label: "In Progress" },
  ];
  
  const data: SupporTableProps[] = tickets?.map((ticket:any) => ({
    ticket_no: ticket?.id,
    user: {
      image: getImage(ticket?.file, ProfileIcon),
      name: ticket?.username,
      email: ticket?.email,
    },
    issue_date: ticket?.created_at?.slice(0, 10),
    status: ticket?.status,
  }));
  const columns: CustomColumnDef<SupporTableProps>[] = [
    {
      accessorKey: "ticket_no",
      header: "Ticket No",
      showSort: true,
      cell: ({ getValue }) => {
        const id = getValue() as SupporTableProps["ticket_no"];
        return <div># {id}</div>;
      },
    },
    {
      accessorKey: "issue_date",
      header: "Issue date",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      id: "user",
      accessorKey: "user",
      header: "Created by",
      accessorFn: (row:any) => row.user,
      enableSorting: true,
      cell: ({ getValue }) => {
        const user = getValue() as SupporTableProps["user"];
        return (
          <div className="flex items-center gap-3 py-[2px]">
            <img
              src={user.file}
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
      accessorKey: "status",
      header: "Ticket Status",
      showSort: true,
      cell: ({ getValue }) => {
        const status = getValue() as SupporTableProps["status"];
        const baseClasses =
          "capitalize px-4 py-1 text-xs font-medium border rounded-full inline-block";
        let statusClass = "";
        if (status?.toLowerCase() === "resolved") {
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
  ];
  return (
    <div className="lg:col-span-2 col-span-1 py-2">
      <div className="flex flex-wrap md:flex-nowrap items-center justify-between mb-4 w-full">
        <h3 className="text-[#3E3E3E] lg:!text-2xl md:!text-xl !text-lg lg:whitespace-nowrap">
          Support Tickets
        </h3>
        <div className="flex gap-2 items-center justify-end">
          <strong className="text-sm">Sort by:</strong>
          <FilterDropdown
            btnText="Status"
            values={statusOptions}
            value={status}
            onChange={(val:any) => setStatus(val)}
          />
        </div>
      </div>
      <TanDataTable
        columns={columns}
        data={data}
        // showSort={false}
        showActions={false}
        clickableColumns={[0]}
        // showCheckbox
        onCellClick={(item) => {
          navigate(`/admin/ticket/${item.id}`);
        }}
        isLoading={isLoading}
        isError={isError}
        // actions={() => (
        //   <DropdownActions
        //     customAction={[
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

export default SupportTicketTable;
