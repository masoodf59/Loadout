import React, { useCallback, useEffect, useState } from "react";
import { usePlaidLink } from "react-plaid-link";
import {
  createPlaidLinkToken,
  exchangePlaidToken,
} from "@src/api/Services/PlaidServices";
import { toast } from "sonner";

interface PlaidConnectProps {
  onAccountLinked?: () => void;
  formValues?: any;
}

const PlaidConnect: React.FC<PlaidConnectProps> = ({
  onAccountLinked,
  formValues,
}) => {
  const formValuesRef = React.useRef(formValues);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [initError, setInitError] = useState<string | null>(null);
  const createLinkToken = async () => {
    try {
      setInitError(null);
      setLoading(true);
      const response: any = await createPlaidLinkToken();
      const linkToken =
        response?.link_token ??
        response?.linkToken ??
        response?.data?.link_token ??
        response?.data?.linkToken ??
        null;
      if (!linkToken) {
        throw new Error("Missing link token in response");
      }
      setToken(linkToken);
      console.log("Fetched link token:", linkToken);
    } catch (err: any) {
      console.error("Error creating link token:", err);
      setInitError(err?.message || "Failed to initialize Plaid Link");
      toast.error("Failed to initialize Plaid Link");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    createLinkToken();
  }, []);

  useEffect(() => {
    formValuesRef.current = formValues;
  }, [formValues]);

  const onSuccess = useCallback(
    async (public_token: string, metadata: any) => {
      const latestValues = formValuesRef.current;
      try {
        const response = await exchangePlaidToken({
          public_token: public_token,
          account_id: metadata?.account_id,
          institutionName: metadata?.institution?.name,
          customerInfo: {
            firstName: latestValues?.first_name,
            lastName: latestValues?.last_name,
            email: latestValues?.email,
            phone: latestValues?.phone,
            address1: latestValues?.address,
            city: latestValues?.city,
            state: latestValues?.state,
            zip: latestValues?.zip_code,
          },
        });
        toast.success("Bank account linked successfully!");
        if (onAccountLinked) onAccountLinked();
      } catch (err: any) {
        console.error("Error exchanging token:", err);
        toast.error("Failed to link account");
      }
    },
    [onAccountLinked, formValues],
  );

  const onError = useCallback((error: any) => {
    console.error("Plaid Link error:", error);
    toast.error("An error occurred while connecting your bank account");
  }, []);

  const config = {
    token: token ?? undefined,
    onSuccess,
    onError,
  };

  const { open, ready } = usePlaidLink(config);

  return (
    <button
      onClick={() => {
        if (ready && token) {
          open();
          return;
        }

        if (loading) {
          toast.info("Initializing Plaid...");
          return;
        }

        // If token failed to initialize, retry
        if (!token) {
          toast.info("Retrying Plaid initialization...");
          createLinkToken();
          return;
        }

        toast.info("Initializing Plaid...");
      }}
      disabled={loading}
      className="px-4 py-2 cursor-pointer bg-[var(--color-bg-yellow)] text-black font-semibold rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      {loading
        ? "Initializing..."
        : initError
          ? "Retry Connect Bank"
          : "Connect Bank Account"}
    </button>
  );
};

export default PlaidConnect;
