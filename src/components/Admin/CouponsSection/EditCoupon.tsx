import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import Select from "../Select";
import { useCallback, useEffect, useState } from "react";
import { fetchPaymentPlans } from "@src/api/Services/PlanServices";
import { toast } from "sonner";
import { GetAllUsers } from "@src/api/Services/Admin/SellerServices";
import CommonButton from "@src/components/Buttons/CommonButton";
import CustomSelect from "../Select/CustomSelect";
import {
  AddCouponsApi,
  GetSingleCouponDetail,
  UpdateCouponApi,
} from "@src/api/Services/Admin/CouponsServices";
import { useNavigate, useParams } from "react-router-dom";
import CustomMultiSelect from "../Select/CustomMultiSelect";

const couponSchema = z.object({
  code: z.string().min(1, "Code is required"),
  type: z.string().min(1, "Type is required"),
  value: z
    .string()
    .min(1, "Discount value is required")
    .refine((val) => !isNaN(Number(val)), {
      message: "Value must be a number",
    }),
  applies_to_plans: z.array(z.number()).optional(),
  applies_to_user_id: z.string().optional(),
  is_active: z.boolean().optional(),
  usage_limit: z.string().optional(),
  start_date: z.string().optional(),
  end_date: z.string().optional(),
});

type CouponFormValues = z.infer<typeof couponSchema>;

export default function EditCoupon() {
  const [plans, setPlans] = useState([]);
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<CouponFormValues>({
    resolver: zodResolver(couponSchema),
    defaultValues: {
      code: "",
      type: "",
      value: "",
      applies_to_plans: [],
      applies_to_user_id: "",
      is_active: false,
      usage_limit: "",
      start_date: "",
      end_date: "",
    },
  });

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    return dateString.split("T")[0];
  };
  const FetchSingleDetail = useCallback(async () => {
    try {
      const resp = await GetSingleCouponDetail(id);
      if (resp?.success === true) {
        const data = resp?.payload;
        reset({
          code: data?.code || "",
          type: data?.type || "",
          value: data?.value || "",
          applies_to_plans: data?.applies_to_plans || [],
          applies_to_user_id:
            data?.for_any === true ? "for_any" : data?.applies_to_user_id || "",
          is_active: data?.is_active || "",
          usage_limit: data?.usage_limit || "",
          start_date: formatDate(data?.start_date),
          end_date: formatDate(data?.end_date),
        });
      }
    } catch (error: any) {
      console.log(error);
    }
  }, []);
  const FetchAllPlansList = useCallback(async () => {
    try {
      const resp = await fetchPaymentPlans("");
      if (resp?.success === true) {
        const newData = resp?.payload?.records?.map((val: any) => {
          return {
            label: val?.name,
            value: Number(val?.id),
          };
        });
        setPlans(newData);
      }
    } catch (error: any) {
      console.log(error);
    }
  }, []);

  const GetAllSellers = async () => {
    try {
      const resp = await GetAllUsers({
        search: "",
        page: 1,
        limit: 100,
        status: "",
      });

      if (resp?.success) {
        const newData = resp?.payload?.records?.map((val: any) => {
          return {
            label: val?.username,
            value: val?.id,
          };
        });
        const updatedData = [{ label: "Any", value: "for_any" }, ...newData];
        setUsers(updatedData || []);
      } else {
        toast.error(resp?.message || "Failed to fetch sellers");
      }
    } catch (error) {
      toast.error("An error occurred while loading sellers.");
    }
  };

  const onSubmit = async (data: CouponFormValues) => {
    try {
      if (data?.type === "percentage" && Number(data?.value) > 100) {
        return toast.error("discount amount cannot be greater then 100");
      }
      let payload;
      if (data?.applies_to_user_id === "for_any") {
        payload = {
          code: data?.code,
          end_date: data?.end_date,
          is_active: data?.is_active,
          start_date: data?.start_date,
          type: data?.type,
          usage_limit: data?.usage_limit,
          value: data?.value,
          applies_to_plans: data?.applies_to_plans,
          for_any: true,
        };
      } else {
        payload = {
          code: data?.code,
          end_date: data?.end_date,
          is_active: data?.is_active,
          start_date: data?.start_date,
          type: data?.type,
          usage_limit: data?.usage_limit,
          value: data?.value,
          applies_to_plans: data?.applies_to_plans,
          applies_to_user_id: data?.applies_to_user_id,
        };
      }
      setLoading(true);
      const resp = await UpdateCouponApi(id, payload);
      if (resp?.success === true) {
        toast.success("Coupon update successfully");
        navigate(-1);
      }
    } catch (error: any) {
      const errorMessage = error?.data?.message || error?.message;
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    FetchAllPlansList();
    FetchSingleDetail();
    GetAllSellers();
  }, []);

  return (
    <>
      <p className="text-2xl font-semibold mb-2">Edit Coupon</p>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          {/* Code */}
          <PrimaryInput
            label="Title"
            {...register("code")}
            error={errors.code?.message}
          />

          {/* Type */}
          <CustomSelect
            label="Type"
            options={[
              { label: "Percentage", value: "percentage" },
              { label: "Fixed", value: "fixed" },
            ]}
            {...register("type")}
            error={errors.type?.message}
          />

          <PrimaryInput
            label="Discount Amount"
            {...register("value")}
            error={errors.value?.message}
          />

          <Controller
            name="applies_to_plans"
            control={control}
            render={({ field }) => (
              <CustomMultiSelect
                label="Select Plan"
                options={plans}
                value={field.value || []}
                onChange={field.onChange}
              />
            )}
          />

          <CustomSelect
            label="Select User"
            options={users}
            {...register("applies_to_user_id")}
          />

          <CustomSelect
            label="Active"
            options={[
              { label: "Yes", value: true },
              { label: "No", value: false },
            ]}
            {...register("is_active")}
          />

          <PrimaryInput label="Usage Limit" {...register("usage_limit")} />

          <PrimaryInput
            type="date"
            label="Start Date"
            {...register("start_date")}
          />

          <PrimaryInput
            type="date"
            label="End Date"
            {...register("end_date")}
          />
        </div>

        <div className="mt-4 flex flex-col justify-end items-end">
          <CommonButton
            label={"Submit"}
            type="submit"
            buttonContainerStyle="bg-[#FDC700] h-[48px]"
            buttonTextStyle="text-sm font-bold"
            disabled={loading}
          />
        </div>
      </form>
    </>
  );
}
