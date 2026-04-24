import { useNavigate } from "react-router-dom";
import { LiaUserMinusSolid } from "react-icons/lia";
import DropdownActions from "@components/Admin/TableDropdown/DropDownActions";
import Searchbar from "@components/Admin/Searchbar";
import FilterDropdown from "@components/Admin/FilterDropdown";
import TanDataTable, {
  type CustomColumnDef,
} from "@components/Admin/Data-table/TanDataTable";


const ListingsTable = () => {
  const navigate = useNavigate()
 
  return (
    <div className="lg:col-span-2 col-span-1 py-2">
      <div className="flex gap-2 flex-wrap md:flex-nowrap items-center justify-between mb-4 w-full">
        <h3 className="text-[#3E3E3E] lg:!text-2xl md:!text-xl !text-lg whitespace-nowrap">
          Manage Listing
        </h3>
        <div className="w-full flex gap-2 items-center md:justify-end md:flex-nowrap flex-wrap">
          <Searchbar
            value={searchTerm}
            setValue={(val) => {
              setSearchTerm(val);
            }}
            parentClassName={"max-w-[350px]"}
            placeHolderText="Search by title, category, seller name.."
          />
          <FilterDropdown values={options} />
          <FilterDropdown values={options1} />
          <FilterDropdown values={options2} />
        </div>
      </div>
      <TanDataTable
        columns={columns}
        data={filteredData}
        // showSort={false}
        showActions={true}
        clickableColumns={[0, 1]}
        showCheckbox
        onCellClick={(item) => {
          navigate(`/admin/manage-listings/${item.id}`);
        }}
        actions={(row) => (
          <DropdownActions
            onView={() => navigate(`/admin/manage-listings/${row.id}`)}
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

export default ListingsTable;
