import { useNavigate } from "react-router-dom";
import { LiaUserMinusSolid } from "react-icons/lia";
import DropdownActions from "@components/Admin/TableDropdown/DropDownActions";
import TanDataTable from "@components/Admin/Data-table/TanDataTable";
interface SellerTableProps {
  columns: any[];
  data: any[];
}
const SellerTable: React.FC<SellerTableProps> = ({ columns, data }) => {
  const navigate = useNavigate();
  return (
    <div className="lg:col-span-2 col-span-1 py-2">
      <TanDataTable
        columns={columns}
        data={data}
        showActions={true}
        clickableColumns={[0, 1]}
        onCellClick={(item: any) => {
          navigate(`/admin/manage-sellers/${item.id}`);
        }}
        actions={(row) => (
          <DropdownActions
            onView={() => navigate(`/admin/manage-sellers/${row.id}`)}
            customAction={[
              {
                icon: <LiaUserMinusSolid size={18} />,
                text: "Suspend Account",
              },
            ]}
          />
        )}
      />
    </div>
  );
};

export default SellerTable;
