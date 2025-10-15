import { getData, postData } from "./apiservice";
import type { AuthLoginRequest, AuthLoginResponse, ProductsResponse } from "./contants";



// API call for fetching products
export const getProducts = async (): Promise<ProductsResponse> => {
  return await getData<ProductsResponse>("/products");
};

export const AuthLogin = async (
    body: AuthLoginRequest

): Promise<AuthLoginResponse> => {
  return await postData<AuthLoginResponse>("/auth/login",body);
};
