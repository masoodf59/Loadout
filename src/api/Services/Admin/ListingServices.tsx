import axiosInstance from "@src/api/Api/AxiosInstance/AxiosInstance";

export const GetListings = async ({
  search = "",
  page = 1,
  limit = 5,
  status = "",
  categoryId = "",
}) => {
  const params = {
    search,
    page,
    limit,
    status,
  };

  if (categoryId) {
    params.categoryId = categoryId;
  }

  const res = await axiosInstance.get("/product/admin", { params });
  return res?.data;
};

export const GetCategories = async () => {
  const res = await axiosInstance.get("/category");
  return res?.data;
};

export const GetListingById = async ({
  listingId,
}: {
  listingId: number | string;
}) => {
  const res = await axiosInstance.get(`/product/${listingId}`);
  return res?.data;
};

export const BulkImportProducts = async (data: FormData) => {
  try {
    const res = await axiosInstance.post("/product/bulk-upload", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res?.data;
  } catch (error) {
    throw error;
  }
};