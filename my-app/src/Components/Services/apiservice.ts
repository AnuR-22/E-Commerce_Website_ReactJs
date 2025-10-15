import axiosInstance from "./axiosInstance";


export const getData = async <T>(
  endpoint: string,
  params: Record<string, unknown> = {}
): Promise<T> => {
  try {
    const res = await axiosInstance.get<T>(endpoint, { params });
    return res.data;
  } catch (err) {
    console.error("GET Error:", err);
    throw err;
  }
};

// POST API Helper
export const postData = async <T, B = unknown>(
  endpoint: string,
  body: B
): Promise<T> => {
  try {
    const res = await axiosInstance.post<T>(endpoint, body);
    return res.data;
  } catch (err) {
    console.error("POST Error:", err);
    throw err;
  }
};


// export const postData = async <T>(endpoint: string, data: unknown) => {
//   try {
//     const isFormData = data instanceof FormData;
//     const response = await axiosInstance.post<T>(endpoint, data, {
//       headers: isFormData
//         ? { "Content-Type": "multipart/form-data" }
//         : undefined,
//     });
//     return response.data;
//   } catch (error) {
//     console.error("POST Error:", error);
//     throw error as Error;
//   }
// };

// export const putData = async <T>(endpoint: string, data: unknown) => {
//   try {
//     const response = await axiosInstance.put<AxiosApiResponse<T>>(
//       endpoint,
//       data
//     );
//     return response;
//   } catch (error) {
//     console.error("PUT Error:", error);
//     throw error;
//   }
// };

// export const deleteData = async <T>(endpoint: string) => {
//   try {
//     const response = await axiosInstance.delete<AxiosApiResponse<T>>(endpoint);
//     return response;
//   } catch (error) {
//     console.error("DELETE Error:", error);
//     throw error;
//   }
// };
