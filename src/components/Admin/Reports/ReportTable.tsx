import { useEffect, useState } from "react";
import DropdownActions from "@components/Admin/TableDropdown/DropDownActions";
import Searchbar from "@components/Admin/Searchbar";
import FilterDropdown from "@components/Admin/FilterDropdown";
import TanDataTable, {
  type CustomColumnDef,
} from "@components/Admin/Data-table/TanDataTable";
import SellerReport from "../ReportDetail/SellerReport";
import ReviewDetail from "../ReportDetail/ReviewDetail";
import ProfileIcon from "../../../assets/Images/userDummy.png";
import DateInput from "../InputField/DateInput";
import { toast } from "sonner";
import { GetReports } from "@src/api/Services/Admin/ReportServices";
import { Navigate } from "react-router-dom";
import Pagination from "../Pagination";
import { getImage } from "@src/utils/GetImageUrl";

type ReportType = "seller" | "review" | "product";
interface ReportRow {
  report_type: ReportType;
}
interface ReportTableProps {
  ref_id: string;
  report_type: ReportType;
  report_date: string;
  report_reason: string;
  reported_by: {
    image: string;
    name: string;
    email: string;
  };
}
const ReportTable: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalEntries, setTotalEntries] = useState(0);
  const [entriesPerPage] = useState(10);
  const [selectDate, setSelectDate] = useState("");
  const [type, setType] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [reports, setReports] = useState<ReportRow[]>([]);
  const GetAllReports = async () => {
    setIsLoading(true);
    setIsError(false);

    try {
      const resp = await GetReports({
        search: searchTerm,
        page: currentPage,
        limit: entriesPerPage,
        date: selectDate,
        type: type,
      });

      if (resp?.success) {
        setReports(resp?.payload?.records || []);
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
    GetAllReports();
  }, [searchTerm, currentPage, selectDate, type]);
  const typeOptions = [
    { value: "", label: "All" },
    { value: "review", label: "Review" },
    { value: "product", label: "Product" },
    { value: "seller", label: "Seller" },
  ];

  const data: ReportTableProps[] = reports?.map((report: any) => ({
    ref_id: report?.target_id,
    report_type: report?.target_type,
    report_date: report?.created_at?.slice(0, 10),
    report_reason: report?.reason,
    reported_by: {
      image: getImage(report?.reporter?.image, ProfileIcon),
      name: report?.reporter?.name,
      email: report?.reporter?.email,
    },
  }));
  const columns: CustomColumnDef<ReportTableProps>[] = [
    {
      accessorKey: "ref_id",
      header: "Ref ID",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "report_type",
      header: "Report Type",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "report_date",
      header: "Report Date",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      accessorKey: "report_reason",
      header: "Report Reason",
      cell: (info) => info.getValue(),
      showSort: true,
    },
    {
      id: "reported_by",
      accessorKey: "reported_by",
      header: "Reported By",
      accessorFn: (row: any) => row.reported_by,
      enableSorting: true,
      cell: ({ getValue }) => {
        const user = getValue() as ReportTableProps["reported_by"];
        return (
          <div className="flex items-center gap-3 py-[2px]">
            <img
              src={user.image}
              alt={user.name}
              className="w-[36px] h-[36px] rounded-full shrink-0 object-cover"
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
  ];
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const renderReportComponent = () => {
    if (!selectedRow) return null;
    if (selectedRow.report_type === "seller") {
      return (
        <SellerReport
          onBack={() => setSelectedRow(null)}
          sellerId={selectedRow?.ref_id}
        />
      );
    }
    if (selectedRow.report_type === "review") {
      return <ReviewDetail onBack={() => setSelectedRow(null)} />;
    }
    if (selectedRow.report_type === "product") {
      return <Navigate to={`/admin/manage-listings/${selectedRow?.ref_id}`} />;
    }
    return null;
  };

  return (
    <>
      {selectedRow ? (
        renderReportComponent()
      ) : (
        <div className="lg:col-span-2 col-span-1 py-2">
          <div className="flex gap-2 flex-wrap md:flex-nowrap items-center justify-between mb-4 w-full">
            <h3 className="text-[#3E3E3E] lg:!text-2xl md:!text-xl !text-lg whitespace-nowrap">
              Manage flags & reports
            </h3>
            <div className="w-full flex gap-2 items-center sm:flex-nowrap flex-wrap md:justify-end">
              <Searchbar
                value={searchTerm}
                setValue={(val) => {
                  setSearchTerm(val);
                  setCurrentPage(1);
                }}
                parentClassName={"max-w-[350px]"}
                placeHolderText="Search by report ID..."
              />
              <FilterDropdown
                btnText="Type"
                values={typeOptions}
                value={type}
                onChange={(val: any) => {
                  setType(val === "" ? "" : val);
                  setCurrentPage(1);
                }}
              />
              <DateInput
                onChange={(val: any) => {
                  setSelectDate(val);
                  setCurrentPage(1);
                }}
              />
            </div>
          </div>
          <TanDataTable
            columns={columns}
            data={data}
            // showSort={false}
            clickableColumns={[0, 1]}
            // showCheckbox
            showActions={true}
            onCellClick={(row) => {
              setSelectedRow(row);
            }}
            actions={(row) => (
              <DropdownActions onView={() => setSelectedRow(row)} />
            )}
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
      )}
    </>
  );
};

export default ReportTable;
