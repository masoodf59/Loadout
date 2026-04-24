import { useEffect, useState } from "react";
import {
  getPlanverificationList,
  UpdatePlanVerifyStatus,
} from "@src/api/Services/PlanServices";
import { DummyUser } from "@src/components/Global/Icon";
import { getImage } from "@src/utils/GetImageUrl";
import TanDataTable from "@components/Admin/Data-table/TanDataTable";
import { LiaUserMinusSolid } from "react-icons/lia";
import DropdownActions from "../TableDropdown/DropDownActions";
import { toast } from "sonner";
import FilterDropdown from "../FilterDropdown";
import Pagination from "../Pagination";
import { FiCheckCircle } from "react-icons/fi";
import ModalStructure from "@src/components/ModalStructure/ModalStructure";
import ShowImageSection from "./ShowImageSection";

interface VerificationProps {
  id: number;
  username: string;
  email: string;
  image: string;
  id_front: string;
  id_back: string;
  status: string;
}

const options = [
  { value: "", label: "All" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "pending", label: "Pending" },
];

export default function VerificationRequests() {
  const [data, setData] = useState<VerificationProps[]>([]);
  const [status, setStatus] = useState("");
  const [totalEntries, setTotalEntries] = useState(0);
  const [entriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [showImage, setShowImage] = useState("");
  const [loading, setLoading] = useState(false);

  const FetchVerificationLists = async () => {
    try {
      setLoading(true);
      const resp = await getPlanverificationList({
        status: status,
        page: currentPage,
        limit: entriesPerPage,
      });
      if (resp?.success === true) {
        setData(resp.payload?.records);
        setTotalEntries(resp?.payload?.totalCount || 0);
      }
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id: any) => {
    try {
      const payload = {
        status: "approved",
      };
      const resp = await UpdatePlanVerifyStatus(id, payload);
      if (resp?.success == true) {
        toast.success("Status updated successfully");
        FetchVerificationLists();
      }
    } catch (error) {
      throw error;
    }
  };

  const handleApproveStatus = (id: any, status: string) => {
    if (status?.toLocaleLowerCase() == "approved") {
      return;
    }
    handleUpdateStatus(id);
  };
  const handleRejectStatus = (id: any) => {
    handleUpdateStatus(id);
  };
  const handleShowFullImage = (image: any) => {
    setShowImage(image);
    setOpen(true);
  };

  useEffect(() => {
    FetchVerificationLists();
  }, [status]);

  const columns: any[] = [
    {
      accessorKey: "id",
      header: "ID",
      showSort: true,
      cell: ({ getValue }: any) => {
        const id = getValue() as VerificationProps["id"];
        return <div>USR-{id}</div>;
      },
    },
    {
      accessorKey: "username",
      header: "Username",
      showSort: true,
      cell: ({ getValue }: any) => {
        const username = getValue() as string;
        return <span className="font-medium text-[#252525]">{username}</span>;
      },
    },
    {
      accessorKey: "email",
      header: "Email",
      showSort: true,
      cell: ({ getValue }: any) => {
        const email = getValue() as string;
        return <span className="text-[#3E3E3E]">{email}</span>;
      },
    },
    {
      accessorKey: "image",
      header: "User Image",
      cell: ({ getValue }: any) => {
        const image = getValue() as string;
        return (
          <img
            src={getImage(image, DummyUser)}
            alt="Profile"
            className="w-[80px] h-[60px] rounded object-cover cursor-pointer"
            onClick={() => handleShowFullImage(image)}
          />
        );
      },
    },
    {
      accessorKey: "id_front",
      header: "Front ID",
      cell: ({ getValue }: any) => {
        const id_front = getValue() as string;
        return (
          <img
            src={getImage(id_front, DummyUser)}
            alt="Profile"
            className="w-[80px] h-[60px] rounded-sm object-cover cursor-pointer"
            onClick={() => handleShowFullImage(id_front)}
          />
        );
      },
    },
    {
      accessorKey: "id_back",
      header: "Back ID",
      cell: ({ getValue }: any) => {
        const id_back = getValue() as string;
        return (
          <img
            src={getImage(id_back, DummyUser)}
            alt="Profile"
            className="w-[80px] h-[60px] rounded-sm  object-cover cursor-pointer"
            onClick={() => handleShowFullImage(id_back)}
          />
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      showSort: true,
      cell: ({ getValue }: any) => {
        const status = getValue() as string;
        const baseClasses =
          "!capitalize px-4 py-1 text-xs font-medium border rounded-full inline-block";
        let statusClass = "";

        if (status?.toLowerCase() === "approved") {
          statusClass = "text-[#067647] border-2 border-[#067647]";
        } else if (status?.toLowerCase() === "rejected") {
          statusClass = "text-[#B42318] border-2 border-[#D92D20]";
        } else if (status?.toLowerCase() === "pending") {
          statusClass = "text-[#B54708] border-2 border-[#DC6803]";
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
    <div>
      <ModalStructure
        isVisible={open}
        onClose={() => {
          setOpen(false);
          setShowImage("");
        }}
        children={<ShowImageSection image={showImage} />}
      />
      <div className="flex items-center justify-between flex-wrap mb-5">
        <h3 className="text-[#3E3E3E] lg:!text-2xl md:!text-xl !text-lg whitespace-nowrap">
          Plan Verification Requests
        </h3>
        <FilterDropdown
          btnText="Status"
          values={options}
          value={status}
          onChange={(val: any) => setStatus(val)}
        />
      </div>
      <TanDataTable
        columns={columns}
        data={data}
        showActions={true}
        clickableColumns={[0, 1]}
        actions={(row) => {
          const customAction = [];
          if (row?.status?.toLowerCase() === "pending") {
            customAction.push(
              {
                icon: <LiaUserMinusSolid size={18} />,
                text: "Rejected",
                onClick: () => {
                  handleRejectStatus(row?.id);
                },
              },
              {
                icon: <FiCheckCircle size={18} />,
                text: "Approved",
                onClick: () => {
                  handleApproveStatus(row?.id, row?.status);
                },
              }
            );
          }
          if (row?.status?.toLocaleLowerCase() == "rejected") {
            customAction.push({
              icon: <FiCheckCircle size={18} />,
              text: "Approved",
              onClick: () => {
                handleApproveStatus(row?.id, row?.status);
              },
            });
          }

          return <DropdownActions customAction={customAction} />;
        }}
        isLoading={loading}
      />

      <Pagination
        totalEntries={totalEntries || 0}
        entriesPerPage={entriesPerPage || 0}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}
