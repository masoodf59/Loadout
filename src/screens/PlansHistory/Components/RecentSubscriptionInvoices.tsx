import { useState } from "react";
import TanDataTable from "@components/Admin/Data-table/TanDataTable";
import { BackArrow } from "@components/Global/Icon";

export type AnalyticsRow = {
  id: number;
  plan: string;
  period: string;
  reason: string;
  amount: string;
  status: string;
  pdf: string;
};

const dummyData: AnalyticsRow[] = [
  {
    id: 1,
    plan: "Basic Plan",
    period: "15 Jul 2023 → 14 Jul 2024",
    reason: "Canceled by You",
    amount: "$199.00",
    status: "Paid",
    pdf: "Download PDF",
  },
  {
    id: 2,
    plan: "Pro Plan",
    period: "10 Aug 2023 → 09 Aug 2024",
    reason: "Expired",
    amount: "$299.00",
    status: "Paid",
    pdf: "Download PDF",
  },
  {
    id: 3,
    plan: "Standard Plan",
    period: "01 Sep 2023 → 31 Aug 2024",
    reason: "Canceled by Admin",
    amount: "$149.00",
    status: "Paid",
    pdf: "Download PDF",
  },
  {
    id: 4,
    plan: "Casual Plan",
    period: "20 Sep 2023 → 19 Sep 2024",
    reason: "Canceled by You",
    amount: "$99.00",
    status: "Paid",
    pdf: "Download PDF",
  },
];

const columns = [
  {
    id: "plan",
    accessorKey: "plan",
    header: "Plan Name",
    enableSorting: true,
  },
  {
    accessorKey: "period",
    header: "Period",
    enableSorting: true,
    cell: ({ getValue }: { getValue: () => string }) => {
      const value = getValue();
      return (
        <span
          className={
            value === "15 Jul 2023 → 14 Jul 2024"
              ? "font-medium"
              : "text-gray-700"
          }
        >
          {value}
        </span>
      );
    },
  },
  {
    accessorKey: "reason",
    header: "End Reason",
    enableSorting: true,
    cell: (info: any) => info.getValue(),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    enableSorting: true,
    cell: (info: any) => info.getValue(),
  },
  {
    accessorKey: "status",
    header: "Status",
    enableSorting: true,
    cell: ({ getValue }: { getValue: () => string }) => {
      const value = getValue();
      return (
        <span
          className={
            value === "Paid"
              ? "text-[#079455] font-medium border border-[#079455] px-2 py-0.5 rounded-full text-sm"
              : "text-gray-700"
          }
        >
          {value}
        </span>
      );
    },
  },
  {
    accessorKey: "pdf",
    header: "Pdf",
    enableSorting: true,
    cell: ({ getValue }: { getValue: () => string }) => {
      const value = getValue();
      return (
        <span
          className={
            value === "Download PDF"
              ? "font-medium text-sm text-[#005BE0] underline cursor-pointer"
              : "text-gray-700"
          }
        >
          {value}
        </span>
      );
    },
  },
];

const RecentSubscriptionInvoices = () => {
  const [page, setPage] = useState(1);
  const rowsPerPage = 3;

  const paginatedData = dummyData.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const totalPages = Math.ceil(dummyData.length / rowsPerPage);

  return (
    <div>
      <div className="mb-6">
        <TanDataTable<AnalyticsRow>
          columns={columns}
          data={paginatedData}
          showSort={false}
          showActions={false}
          clickableColumns={[0]}
          showCheckbox={false}
          className={"border border-[#2525251A] rounded-16"}
        />
      </div>

      <div className="flex justify-between items-center">
        <p>
          Showing page {page} of {totalPages} entries
        </p>

        <div className="flex items-center">
          <button
            disabled={page === 1}
            onClick={() => setPage((prev) => prev - 1)}
            className={`px-3 py-2 border border-[#2525251A] rounded-l ${
              page === 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <img src={BackArrow} alt="Prev" />
          </button>

          <div className="flex items-center">
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((num) => {
                if (totalPages <= 3) return true;
                if (num === 1 || num === totalPages) return true;
                if (num === page) return true;
                if (num === page - 1 || num === page + 1) return true;
                return false;
              })
              .map((num, idx, arr) => {
                const prevNum = arr[idx - 1];
                if (idx > 0 && num - prevNum > 1) {
                  return (
                    <span key={`dots-${num}`} className="px-2">
                      ...
                    </span>
                  );
                }
                return (
                  <button
                    key={num}
                    onClick={() => setPage(num)}
                    className={`px-3 py-1 border border-[#2525251A] ${
                      page === num
                        ? "text-[#181D27] font-medium"
                        : "text-[#BBBBBB] font-medium"
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
          </div>

          <button
            disabled={page === totalPages}
            onClick={() => setPage((prev) => prev + 1)}
            className={`px-3 py-2 border border-[#2525251A] rounded-r ${
              page === totalPages ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <img src={BackArrow} alt="Next" className="rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecentSubscriptionInvoices;
