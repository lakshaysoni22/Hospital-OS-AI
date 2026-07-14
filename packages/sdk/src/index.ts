import type { ApiResponse } from "@hospitalos/contracts";

export type HttpMethod = "DELETE" | "GET" | "PATCH" | "POST" | "PUT";

export interface RequestOptions<TBody = unknown> {
  readonly body?: TBody;
  readonly headers?: HeadersInit;
  readonly method?: HttpMethod;
  readonly signal?: AbortSignal;
}

export interface HospitalOSClientOptions {
  readonly baseUrl: string;
  readonly fetcher?: typeof fetch;
}

export interface HospitalOSClient {
  request<TResponse, TBody = unknown>(
    path: string,
    options?: RequestOptions<TBody>
  ): Promise<ApiResponse<TResponse>>;
}

export function createHospitalOSClient(options: HospitalOSClientOptions): HospitalOSClient {
  const fetcher = options.fetcher ?? fetch;

  return {
    async request<TResponse, TBody = unknown>(
      path: string,
      requestOptions: RequestOptions<TBody> = {}
    ): Promise<ApiResponse<TResponse>> {
      const response = await fetcher(new URL(path, options.baseUrl), {
        body:
          requestOptions.body === undefined ? undefined : JSON.stringify(requestOptions.body),
        headers: {
          "Content-Type": "application/json",
          ...requestOptions.headers
        },
        method: requestOptions.method ?? "GET",
        signal: requestOptions.signal
      });

      return (await response.json()) as ApiResponse<TResponse>;
    }
  };
}

