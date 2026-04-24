import TanDataTable, {
  type CustomColumnDef,
} from "@components/Admin/Data-table/TanDataTable";

export type AnalyticsRow = {
  id: number;
  plan: string;
  period: string;
  reason: string;
  amount: string;
  status: string;
};
const dummyData: AnalyticsRow[] = [
  {
    id: 1,
    plan: "Basic Plan",
    period: "15 Jul 2023 → 14 Jul 2024",
    reason: "Canceled by You",
    amount: "$199.00",
    status: "Paid",
  },
  {
    id: 1,
    plan: "Basic Plan",
    period: "15 Jul 2023 → 14 Jul 2024",
    reason: "Canceled by You",
    amount: "$199.00",
    status: "Paid",
  },
];

const columns: CustomColumnDef<AnalyticsRow>[] = [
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
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <span
          className={
            value === "15 Jul 2023 → 14 Jul 2024"
              ? "font-medium"
              : "text-gray-700"
          }
        ></span>
      );
    },
  },
  {
    accessorKey: "reason",
    header: "End Reason",
    enableSorting: true,
    cell: ({ getValue }) => getValue(),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    enableSorting: true,
    cell: ({ getValue }) => getValue(),
  },
  {
    accessorKey: "status",
    header: "Status",
    enableSorting: true,
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <span
          className={
            value === "Paid"
              ? "text-[#079455] font-medium border border-[#079455] px-2 py-0.5 rounded-full text-sm"
              : "text-gray-700"
          }
        ></span>
      );
    },
  },
];

const ExpiredSubscriptions = () => {
  return (
    <div>
      <div className="mb-20">
        <TanDataTable<AnalyticsRow>
          columns={columns}
          data={dummyData}
          showSort={false}
          showActions={false}
          clickableColumns={[0]}
          showCheckbox={false}
          className={"border border-[#2525251A] rounded-16"}
        />
      </div>
    </div>
  );
};

export default ExpiredSubscriptions;
