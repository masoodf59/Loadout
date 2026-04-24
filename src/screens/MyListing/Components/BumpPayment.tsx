import { Country, State, City } from "country-state-city";
import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation, useNavigate } from "react-router-dom";
import { PurchaseAddons } from "@src/api/Services/PlanServices";
import { toast } from "sonner";
import { useEffect } from "react";
import { useRef } from "react";
import { getLinkedBankAccounts } from "@src/api/Services/PlaidServices";
import useUserStore from "@src/components/Store/UseAuthStore";
import PrimaryInput from "@src/components/inputs/PrimaryInput";
import ReusableDropdown from "@src/components/DropDown/ReusableDropdown";
import PlaidConnect from "@src/components/PlaidConnect";
import CommonButton from "@src/components/Buttons/CommonButton";
import { arrowright, checkicon } from "@src/components/Global/Icon";
import { getAddons } from "@src/api/Services/Admin/AddonsServices";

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

export default function BumpPayment() {
  const { state } = useLocation();
  const [openCountry, setOpenCountry] = useState(false);
  const [openState, setOpenState] = useState(false);
  const [openCity, setOpenCity] = useState(false);
  const countryRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<HTMLDivElement>(null);
  const cityRef = useRef<HTMLDivElement>(null);
  const { user } = useUserStore();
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
  const [isLoading, setIsLoading] = useState(false);
  const watchedState = watch("state");
  const watchedCity = watch("city");
  const [bump, setBump] = useState<any>([]);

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

  const countryItems = countries?.map((c) => ({
    label: c.name,
    onClick: () => {
      setSelectedCountry(c.isoCode);
      setSelectedState("");
      setValue("country", c.name);
      setValue("state", "");
      setValue("city", "");
    },
  }));

  const filteredStates = useMemo(() => {
    if (!watchedState) return states;

    return states.filter((s: any) =>
      s.name.toLowerCase().includes(watchedState.toLowerCase()),
    );
  }, [watchedState, states]);

  const stateItems = filteredStates?.map((s: any) => ({
    label: s.name,
    stateCode: s.isoCode,
    onClick: () => {
      setSelectedState(s.isoCode);
      setValue("state", s.isoCode);
      setValue("city", "");
    },
  }));

  const filteredCities = useMemo(() => {
    if (!watchedCity) return cities;

    return cities.filter((c: any) =>
      c.name.toLowerCase().includes(watchedCity.toLowerCase()),
    );
  }, [watchedCity, cities]);

  const cityItems = filteredCities?.map((c) => ({
    label: c.name,
    onClick: () => {
      setValue("city", c.name);
    },
  }));

  const fetchAddons = async () => {
    try {
      const res = await getAddons();
      if (res?.success == true) {
        const bumpAddon = res?.payload?.records?.find((addons: any) =>
          addons.type.toLowerCase().includes("bump"),
        );
        setBump(bumpAddon);
      }
    } catch (error) {
      throw error;
    }
  };

  const onSubmit = async (values: z.infer<typeof checkoutSchema>) => {
    try {
      const productIds = state?.map((val: any) => val?.id);
      const payload = {
        addOnId: bump?.id,
        productIds: productIds,
        bankAccountId: Number(selectedBankId),
        customerInfo: {
          firstName: values.first_name,
          lastName: values.last_name,
          email: values.email,
          phone: values.phone,
          address1: values.address,
          city: values.city,
          state: values.state,
          zip: values.zip_code,
          country: "US",
        },
      };
      setIsLoading(true);

      const resp = await PurchaseAddons(payload);

      if (resp?.success === true) {
        toast.success(resp?.message || resp?.data?.message);
        navigate("/my-listing", { state: { refresh: true, tab: "featured" } });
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

  useEffect(() => {
    fetchAddons();
  }, [state]);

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
    <div className="container p-7 lg:px-30! lg:py-20! ">
      <div className="grid grid-cols-1 md:grid-cols-[60%_40%] lg:grid-cols-[65%_35%] gap-8">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className=" shadow-sm rounded-lg border border-gray-200 p-5"
        >
          <p className="text-4xl font-semibold text-center text-gray-700">
            Confirm & Pay
          </p>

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
                <PlaidConnect onAccountLinked={fetchLinkedBankAccounts} />
              </div>
            </div>

            {errors.bank_account_id && selectedBankId === "" && (
              <p className="text-red-500 text-sm mt-2">
                {errors.bank_account_id.message}
              </p>
            )}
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

        <div>
          <div
            className={`rounded-xl lg:py-9 lg:px-11 p-8 relative border border-gray-100  shadow`}
          >
            <p className="text-[20px] md:text-[25px] lg:text-[27px] font-roboto font-bold mb-3 text-gray-800 font-inter">
              {user?.green_subscriptions[0]?.plan?.name}
            </p>
            <p className="text-md md:text-lg lg:text-lg font-medium text-gray-400 tracking-wider uppercase font-inter">
              Order Summary
            </p>
            <p className="text-xl lg:text-2xl font-semibold my-4 text-gray-800 font-inter">
              {state
                ?.map((val: any) => val?.title)
                .filter(Boolean)
                .join(", ")}
            </p>

            <hr className="text-gray-200 mb-4 mt-2" />
            <p className="text-lg lg:text-2xl font-semibold lg:font-medium mb-4 text-gray-800 font-inter">
              What You're Paying For
            </p>
            {user?.green_subscriptions[0]?.plan?.name ===
              "Buyer/Casual Seller" && state[0]?.bump === true ? (
              <div className="flex items-center justify-between">
                <p className="text-lg lg:text-xl font-medium text-gray-700 font-inter">
                  Featured Listing{" "}
                </p>
                <p className="text-xl lg:text-2xl font-semibold font-inter text-black">
                  $5
                </p>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <p className="text-lg font-medium text-gray-700 font-inter flex items-center gap-1">
                  <img src={checkicon} className="w-6" alt="" /> Listing
                  Fee(Casual)
                </p>
                <p className="text-2xl font-semibold font-inter text-black">
                  $4
                </p>
              </div>
            )}
            {user?.green_subscriptions[0]?.plan?.name === "Standard Seller" &&
              state[0]?.bump === true && (
                <div className="flex items-center justify-between">
                  <p className="text-lg lg:text-xl font-medium text-gray-600 font-inter">
                    Featured Listing
                  </p>
                  <p className="text-xl lg:text-2xl font-semibold font-inter text-black">
                    $4
                  </p>
                </div>
              )}

            {user?.green_subscriptions[0]?.plan?.name === "Pro Seller" && (
              <>
                <div className="flex items-center justify-between my-2">
                  <p className="text-lg font-medium text-gray-600 font-inter">
                    Featured Listing (s)
                  </p>
                  <p className="text-xl lg:text-2xl font-semibold font-inter text-black">
                    $2
                  </p>
                </div>
                <div className="flex items-start gap-3 justify-start">
                  <p className="text-lg font-medium text-gray-600 font-inter">
                    Quantity:{" "}
                  </p>
                  <p className="text-xl text-gray-600 font-semibold font-inter text-black">
                    {state?.length}
                  </p>
                </div>
              </>
            )}
            <hr className="text-gray-200 lg:mt-3" />
            <p className="text-lg md:text-xl lg:text-xl font-medium text-start lg:mb-2 leading-loose font-inter rounded-lg text-gray-500 mt-10 mb-2">
              Your listing will go live <br /> immediately after successful
              payment.
            </p>
            <div className="absolute left-0 top-10 bottom-10 w-[5px] bg-yellow-500 rounded-r-full" />
          </div>
          <div className="mt-5 px-2 flex items-center justify-between">
            <p className="text-2xl font-medium text-gray-700">Total</p>
            {user?.green_subscriptions[0]?.plan?.name === "Pro Seller" ? (
              <p className="text-2xl font-semibold">
                <span className="text-sm font-medium">USD</span> $
                {state?.length * 2}
              </p>
            ) : user?.green_subscriptions[0]?.plan?.name ===
                "Standard Seller" && state[0]?.bump === true ? (
              <p className="text-2xl font-semibold">
                <span className="text-sm font-medium">USD</span> ${4}
              </p>
            ) : user?.green_subscriptions[0]?.plan?.name ===
                "Buyer/Casual Seller" && state[0]?.bump === true ? (
              <p className="text-2xl font-semibold">
                <span className="text-sm font-medium">USD</span> ${5}
              </p>
            ) : user?.green_subscriptions[0]?.plan?.name ===
              "Buyer/Casual Seller" ? (
              <p className="text-2xl font-semibold">
                <span className="text-sm font-medium">USD</span> ${4}
              </p>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
