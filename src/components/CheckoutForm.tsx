import PrimaryInput from "./inputs/PrimaryInput";
import CommonButton from "./Buttons/CommonButton";
import { arrowright, checkicon, crossicon } from "./Global/Icon";
import { Country, State, City } from "country-state-city";
import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation, useNavigate } from "react-router-dom";
import { PurchasePlan } from "@src/api/Services/PlanServices";
import { toast } from "sonner";
import { useEffect } from "react";
import ReusableDropdown from "./DropDown/ReusableDropdown";
import { useRef } from "react";
import PlaidConnect from "./PlaidConnect";
import { getLinkedBankAccounts } from "@src/api/Services/PlaidServices";

const checkoutSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().optional(),
  discount_code: z.string().optional(),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .refine((val) => val.startsWith("1"), {
      message: "Enter a valid US phone number",
    }),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  country: z.string().min(1, "Country is required"),
  zip_code: z.string().min(3, "Zip code is required"),
  bank_account_id: z.string().min(1, "Please select a bank account"),
});

export default function CheckoutForm() {
  const { state } = useLocation();
  const [openCountry, setOpenCountry] = useState(false);
  const [openState, setOpenState] = useState(false);
  const [openCity, setOpenCity] = useState(false);
  const countryRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<HTMLDivElement>(null);
  const cityRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [selectedState, setSelectedState] = useState<string>("");
  const [linkedBankAccounts, setLinkedBankAccounts] = useState<any[]>([]);
  const [selectedBankId, setSelectedBankId] = useState<string>("");
  const [loadingBanks, setLoadingBanks] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      address: "",
      country: "",
      city: "",
      state: "",
      zip_code: "",
      bank_account_id: "",
      discount_code: "",
    },
  });
  const allValues = watch();
  const [isLoading, setIsLoading] = useState(false);
  const [discountCode, setDiscountCode] = useState("");
  const [addDiscountCode, setAddDiscountCode] = useState("");
  const watchedState = watch("state");
  const watchedCity = watch("city");

  const countries = useMemo(
    () =>
      Country.getAllCountries()?.filter(
        (val: any) => val?.name === "United States",
      ),
    [],
  );
  const states = useMemo(
    () => (selectedCountry ? State.getStatesOfCountry(selectedCountry) : []),
    [selectedCountry],
  );
  const cities = useMemo(
    () =>
      selectedCountry && selectedState
        ? City.getCitiesOfState(selectedCountry, selectedState)
        : [],
    [selectedCountry, selectedState],
  );

  const fetchLinkedBankAccounts = async () => {
    try {
      setLoadingBanks(true);
      const response = await getLinkedBankAccounts();
      setLinkedBankAccounts(response?.accounts || []);
      if (response?.accounts?.length === 0) {
        toast.info("Please connect a bank account first");
      }
    } catch (error: any) {
      console.error("Error fetching bank accounts:", error);
      toast.error("Failed to fetch linked accounts");
    } finally {
      setLoadingBanks(false);
    }
  };

  useEffect(() => {
    fetchLinkedBankAccounts();
  }, []);

  const countryItems = countries.map((c) => ({
    label: c.name,
    onClick: () => {
      setSelectedCountry(c.isoCode);
      setSelectedState("");
      setValue("country", c.name);
      setValue("state", "");
      setValue("city", "");
    },
  }));

  const filteredCities = useMemo(() => {
    if (!watchedCity) return cities;

    return cities.filter((c: any) =>
      c.name.toLowerCase().includes(watchedCity.toLowerCase()),
    );
  }, [watchedCity, cities]);

  const cityItems = filteredCities.map((c: any) => ({
    label: c.name,
    onClick: () => {
      setValue("city", c.name);
      setOpenCity(false);
    },
  }));

  const filteredStates = useMemo(() => {
    if (!watchedState) return states;

    return states.filter((s: any) =>
      s.name.toLowerCase().includes(watchedState.toLowerCase()),
    );
  }, [watchedState, states]);

  const stateItems = filteredStates.map((s: any) => ({
    label: s.name,
    onClick: () => {
      setSelectedState(s.isoCode);
      setValue("state", s.name);
      setValue("city", "");
      setOpenState(false);
    },
  }));

  const onSubmit = async (values: z.infer<typeof checkoutSchema>) => {
    try {
      const payload = {
        planId: state?.id,
        bankAccountId: Number(selectedBankId),
        discount_code: addDiscountCode,
        customerInfo: {
          firstName: values.first_name,
          lastName: values.last_name,
          email: values.email,
          phone: values.phone,
          address1: values.address,
          city: values.city,
          state: values.state,
          zip: values.zip_code,
        },
      };
      setIsLoading(true);

      const resp = await PurchasePlan(payload);
      if (resp?.success === true) {
        toast.success(resp?.message || resp?.data?.message);
        navigate("/thanks");
        setIsLoading(false);
      }
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message
        ? error?.response?.data?.message
        : error?.message;
      toast.error(errorMessage);
      setIsLoading(false);
    }
  };

  const handleApplyDiscount = () => {
    setAddDiscountCode(discountCode);
    toast.success("Discount added successfully");
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        !countryRef.current?.contains(e.target as Node) &&
        !stateRef.current?.contains(e.target as Node) &&
        !cityRef.current?.contains(e.target as Node)
      ) {
        setOpenCountry(false);
        setOpenState(false);
        setOpenCity(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="container pt-7 lg:px-30! lg:py-20! ">
      <div className="grid grid-cols-1 md:grid-cols-[60%_40%] lg:grid-cols-[65%_35%] gap-2">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className=" shadow-sm rounded-lg border border-gray-200 lg:p-5 p-2"
        >
          <p className="text-4xl font-semibold text-center text-gray-700">
            Confirm & Pay
          </p>
          <div className="lg:px-5 mt-4 sm:hidden md:hidden lg:hidden block">
            <div
              className={`rounded-lg lg:p-6 p-2 relative  ${
                state?.name == "Standard Seller"
                  ? "bg-gray-900 text-white border-gray-700"
                  : "bg-white"
              }`}
            >
              <p className="text-[16px] font-roboto font-bold mb-2">
                {state?.name}
              </p>

              <div className="text-[50px] font-khula font-bold">
                ${state?.price}
                <span className="text-2xl font-semibold text-gray-600">
                  / Year
                </span>
              </div>

              <p className="font-roboto text-[16px] my-4 font-normal">
                {state?.description}
              </p>
              <hr className="text-gray-600" />
              <div className="absolute left-0 top-40 bottom-20 w-[3px] bg-yellow-500 rounded-r-full" />

              <ul className="my-6 space-y-2 text-[16px] font-roboto font-normal">
                <div className="px-2">
                  {state?.features?.map((val: any) => {
                    return (
                      <>
                        <div className="flex items-center gap-1 mt-3">
                          <img
                            src={
                              val?.is_allowed === true ? checkicon : crossicon
                            }
                            alt=""
                          />
                          <p>{val?.title ? val?.title : val?.type}</p>
                        </div>
                      </>
                    );
                  })}
                </div>
              </ul>
              <hr className="text-gray-600 mb-5" />
              <p className="font-roboto text-[16px] text-gray-400">
                Secure subscription billed annually. Cancel anytime
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mt-4">
            <PrimaryInput
              label="First Name *"
              placeholder="first name.."
              {...register("first_name")}
              error={errors.first_name?.message}
            />

            <PrimaryInput
              label="Last Name"
              placeholder="last name.."
              {...register("last_name")}
              error={errors.last_name?.message}
            />

            <PrimaryInput
              label="Email *"
              placeholder="enter email.."
              {...register("email")}
              error={errors.email?.message}
            />

            <div className="phone-field">
              <label className="font-medium text-gray-900">
                Phone Number *
              </label>

              <div className="phone-input-wrapper mt-1">
                <span className="country-code">+1</span>

                <input
                  type="tel"
                  placeholder="Enter phone..."
                  maxLength={10}
                  {...register("phone", {
                    required: "Phone number is required",
                    pattern: {
                      value: /^[2-9]\d{9}$/,
                      message: "Enter a valid US phone number",
                    },
                    setValueAs: (value) => (value ? `1${value}` : ""),
                  })}
                />
              </div>

              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.phone.message}
                </p>
              )}
            </div>
            <div className="relative">
              <PrimaryInput
                label="Country *"
                value={watch("country")}
                placeholder="Select country"
                onFocus={() => {
                  setOpenCountry(true);
                  setOpenState(false);
                  setOpenCity(false);
                }}
                error={errors.country?.message}
              />

              {openCountry && (
                <div
                  className="h-[20vh] overflow-y-scroll absolute bg-white shadow w-full z-50"
                  ref={countryRef}
                >
                  <ReusableDropdown
                    items={countryItems.map((item) => ({
                      ...item,
                      onClick: () => {
                        item.onClick?.();
                        setOpenCountry(false);
                      },
                    }))}
                  />
                </div>
              )}
            </div>
            <div className="relative">
              <PrimaryInput
                label="State *"
                placeholder="Select or type state"
                value={watch("state")}
                disabled={!selectedCountry}
                onChange={(e: any) => {
                  setValue("state", e.target.value);
                  setSelectedState("");
                  setOpenState(true);
                }}
                onFocus={() => {
                  if (!selectedCountry) return;
                  setOpenState(true);
                  setOpenCountry(false);
                  setOpenCity(false);
                }}
                error={errors.state?.message}
              />

              {openState && (
                <div
                  className="h-[20vh] overflow-y-scroll absolute bg-white shadow w-full z-50"
                  ref={stateRef}
                >
                  <ReusableDropdown
                    items={stateItems.map((item) => ({
                      ...item,
                      onClick: () => {
                        item.onClick?.();
                        setOpenState(false);
                      },
                    }))}
                  />
                </div>
              )}
            </div>

            <div className="relative">
              <PrimaryInput
                label="City *"
                placeholder="Select or type city"
                value={watch("city")}
                disabled={!selectedState}
                onChange={(e: any) => {
                  setValue("city", e.target.value);
                  setOpenCity(true);
                }}
                onFocus={() => {
                  if (!selectedState) return;
                  setOpenCity(true);
                  setOpenCountry(false);
                  setOpenState(false);
                }}
                error={errors.city?.message}
              />

              {openCity && (
                <div
                  className="h-[20vh] overflow-y-scroll absolute bg-white shadow w-full z-50"
                  ref={cityRef}
                >
                  <ReusableDropdown
                    items={cityItems.map((item) => ({
                      ...item,
                      onClick: () => {
                        item.onClick?.();
                        setOpenCity(false);
                      },
                    }))}
                  />
                </div>
              )}
            </div>

            <PrimaryInput
              label="Address *"
              placeholder="enter address.."
              {...register("address")}
              error={errors.address?.message}
            />

            <PrimaryInput
              label="ZipCode *"
              placeholder="enter zipcode.."
              type="number"
              {...register("zip_code")}
              error={errors.zip_code?.message}
            />
          </div>

          <p className="text-lg font-medium mt-4">Payment Method</p>

          <div className="mt-4 p-4 border border-gray-200 rounded-lg">
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-3">
                Your Linked Bank Accounts
              </p>

              {loadingBanks ? (
                <p className="text-gray-500">Loading accounts...</p>
              ) : linkedBankAccounts.length > 0 ? (
                <div className="space-y-2 mb-4">
                  {linkedBankAccounts.map((bank: any) => (
                    <label
                      key={bank.id}
                      className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                    >
                      <input
                        type="radio"
                        name="bank_account"
                        value={bank.id}
                        checked={selectedBankId === bank.id.toString()}
                        onChange={(e) => {
                          setSelectedBankId(e.target.value);
                          setValue("bank_account_id", e.target.value);
                        }}
                        className="w-4 h-4 text-yellow-500"
                      />
                      <div className="ml-3">
                        <p className="font-medium text-gray-800">
                          {bank.account_name} (**** {bank.account_mask})
                        </p>
                        {bank.is_default && (
                          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                            Default
                          </span>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 mb-4">
                  No bank accounts linked yet
                </p>
              )}

              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 mb-2">
                  {linkedBankAccounts.length > 0
                    ? "Add another bank account:"
                    : "Connect your bank account to continue:"}
                </p>
                <PlaidConnect
                  onAccountLinked={fetchLinkedBankAccounts}
                  formValues={allValues}
                />
              </div>
            </div>

            {errors.bank_account_id && selectedBankId === "" && (
              <p className="text-red-500 text-sm mt-2">
                {errors.bank_account_id.message}
              </p>
            )}
          </div>

          <div className="block sm:hidden md:hidden lg:hidden ">
            <div className="mt-5 flex gap-1 flex-1 items-center gap-2">
              <PrimaryInput
                placeholder="Discount code"
                className="mt-1"
                onChange={(e: any) => setDiscountCode(e.target.value)}
                type="text"
              />
              <CommonButton
                label="Apply"
                buttonContainerStyle="!w-fit text-black font-semibold py-3! justify-center bg-[var(--color-bg-yellow)]"
                disabled={addDiscountCode ? true : false}
                onClick={handleApplyDiscount}
              />
            </div>
            <hr className="text-gray-200 mt-5" />
            <div className="mt-5 flex items-center justify-between">
              <p className="text-2xl font-medium text-gray-600">Total</p>
              <p className="text-2xl font-medium text-gray-600">
                <span className="text-sm text-gray-900">USD</span> $
                {state?.price}
              </p>
            </div>
          </div>

          <CommonButton
            label="Pay Now"
            right_icon={arrowright}
            type="submit"
            disabled={isLoading}
            buttonContainerStyle="!w-full mt-4 text-black font-semibold justify-center bg-[var(--color-bg-yellow)]"
          />
          <div className="text-center mt-5 font-medium text-gray-800">
            <p>Secure Checkout | All transactions are encrypted</p>
          </div>
        </form>
        <div className="px-5  sm:block md:block lg:block hidden">
          <div
            className={`rounded-lg p-6 relative shadow-lg ${
              state?.name == "Standard Seller"
                ? "bg-gray-900 text-white border-gray-700"
                : "bg-white"
            }`}
          >
            <p className="text-[16px] font-roboto font-bold mb-2">
              {state?.name}
            </p>

            <div className="text-[50px] font-khula font-bold">
              ${state?.price}
              <span className="text-2xl font-semibold text-gray-600">
                / Year
              </span>
            </div>

            <p className="font-roboto text-[16px] my-4 font-normal">
              {state?.description}
            </p>
            <hr className="text-gray-600" />
            <div className="absolute left-0 top-40 bottom-20 w-[3px] bg-yellow-500 rounded-r-full" />

            <ul className="my-6 space-y-2 text-[16px] font-roboto font-normal">
              <div className="px-2">
                {state?.features?.map((val: any) => {
                  return (
                    <>
                      <div className="flex items-center gap-1 mt-3">
                        <img
                          src={val?.is_allowed === true ? checkicon : crossicon}
                          alt=""
                        />
                        <p>{val?.title ? val?.title : val?.type}</p>
                      </div>
                    </>
                  );
                })}
              </div>
            </ul>
            <hr className="text-gray-600 mb-5" />
            <p className="font-roboto text-[16px] text-gray-400">
              Secure subscription billed annually. Cancel anytime
            </p>
          </div>
          <div className="mt-5 flex gap-1 flex-1 items-center gap-2">
            <PrimaryInput
              placeholder="Discount code"
              className="mt-1"
              onChange={(e: any) => setDiscountCode(e.target.value)}
              type="text"
            />
            <CommonButton
              label="Apply"
              buttonContainerStyle="!w-fit text-black font-semibold py-3! justify-center bg-[var(--color-bg-yellow)]"
              disabled={addDiscountCode ? true : false}
              onClick={handleApplyDiscount}
            />
          </div>
          <hr className="text-gray-200 mt-5" />
          <div className="mt-5 flex items-center justify-between">
            <p className="text-2xl font-medium text-gray-600">Total</p>
            <p className="text-2xl font-medium text-gray-600">
              <span className="text-sm text-gray-900">USD</span> ${state?.price}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
