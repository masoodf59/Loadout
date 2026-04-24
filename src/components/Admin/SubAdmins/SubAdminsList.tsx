import {
  DeleteSubAdminApi,
  GetSubAdminsList,
} from "@src/api/Services/Admin/SubAdminServices";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DropdownActions from "../TableDropdown/DropDownActions";
import TanDataTable from "../Data-table/TanDataTable";
import { BiEdit } from "react-icons/bi";
import Searchbar from "../Searchbar";
import Pagination from "../Pagination";
import { toast } from "sonner";
import { MdDeleteOutline } from "react-icons/md";

export default function SubAdminsList() {
  const navigate = useNavigate();
  const [allAdmins, setAllAdmins] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalEntries, setTotalEntries] = useState(0);
  const [loading, setLoading] = useState(false);
  const [entriesPerPage] = useState(10);

  const FetchAllAdminsData = async () => {
    try {
      setLoading(true);
      const resp = await GetSubAdminsList({
        page: currentPage,
        limit: entriesPerPage,
      });
      if (resp?.success == true) {
        setAllAdmins(resp?.payload?.records);
        setTotalEntries(resp?.payload?.totalCount || 0);
      } else {
        setAllAdmins([]);
      }
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      accessorKey: "id",
      header: "ID",
      showSort: true,
      cell: ({ getValue }: any) => {
        const id = getValue() as number;
        return <div>{id}</div>;
      },
    },
    {
      id: "username",
      header: "Sub Admin Name",
      accessorFn: (row: any) => row.username,
      enableSorting: false,
      cell: (info: any) => info.getValue(),
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: (info: any) => info.getValue(),
      showSort: false,
    },
  ];

  const handleUpdateUser = (id: any) => {
    navigate(`/admin/update-sub-admin/${id}`);
  };

  const handleDeleteUser = async (id: any) => {
    try {
      const resp = await DeleteSubAdminApi(id);
      if (resp?.success === true) {
        toast.success("Sub admin delete successfully");
        FetchAllAdminsData();
      }
    } catch (error: any) {
      const errorMessage = error?.message
        ? error?.message
        : error?.data?.message;
      toast.error(errorMessage || "failed to delete sub admin");
    }
  };

  const FilterData = searchTerm
    ? allAdmins?.filter(
        (val: any) =>
          val?.username?.toLowerCase()?.includes(searchTerm.toLowerCase()) ||
          val?.email?.toLowerCase()?.includes(searchTerm.toLowerCase()),
      )
    : allAdmins;

  useEffect(() => {
    FetchAllAdminsData();
  }, [currentPage]);
  return (
    <>
      <div className="flex flex-wrap justify-between items-center">
        <h4>Sub Admins List</h4>
        <button
          className="bg-[#8B6A3A] text-white px-5 py-3 text-md font-medium rounded-sm hover:bg-brown-800 transition cursor-pointer"
          onClick={() => navigate("/admin/add-sub-admin")}
        >
          Add Sub Admin
        </button>
      </div>
      <div className="flex justify-end my-3">
        {FilterData?.length > 0 && !searchTerm && (
          <Searchbar
            value={searchTerm}
            setValue={(val: string) => {
              setSearchTerm(val);
            }}
          />
        )}
      </div>
      <div className="lg:col-span-2 col-span-1 py-2">
        <TanDataTable
          columns={columns}
          data={FilterData}
          showActions={true}
          clickableColumns={[0, 1]}
          actions={(row: any) => {
            return (
              <DropdownActions
                customAction={[
                  {
                    icon: <BiEdit size={18} />,
                    text: "Update",
                    onClick: () => {
                      handleUpdateUser(row.id);
                    },
                  },
                  {
                    icon: <MdDeleteOutline size={18} />,
                    text: "Delete",
                    onClick: () => {
                      handleDeleteUser(row.id);
                    },
                  },
                ]}
              />
            );
          }}
          isLoading={loading}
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
    </>
  );
}
