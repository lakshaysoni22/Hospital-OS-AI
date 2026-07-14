import type { ISODateTimeString, RequestId } from "@hospitalos/types";

export interface ApiMeta {
  readonly requestId: RequestId;
  readonly timestamp: ISODateTimeString;
}

export interface ApiError {
  readonly code: string;
  readonly message: string;
  readonly details?: Record<string, unknown>;
}

export interface ApiSuccess<TData> {
  readonly data: TData;
  readonly meta: ApiMeta;
}

export interface ApiFailure {
  readonly error: ApiError;
  readonly meta: ApiMeta;
}

export type ApiResponse<TData> = ApiSuccess<TData> | ApiFailure;

export interface CursorPage<TItem> {
  readonly items: readonly TItem[];
  readonly nextCursor?: string;
}

export type ApiVersion = "v1";

