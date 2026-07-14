export type Brand<TValue, TBrand extends string> = TValue & {
  readonly __brand: TBrand;
};

export type EntityId = Brand<string, "EntityId">;
export type ISODateTimeString = Brand<string, "ISODateTimeString">;
export type RequestId = Brand<string, "RequestId">;

export type UnknownRecord = Record<string, unknown>;

export interface AuditMetadata {
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
}

export interface PlatformEvent<TType extends string = string, TPayload = UnknownRecord> {
  readonly id: EntityId;
  readonly occurredAt: ISODateTimeString;
  readonly payload: TPayload;
  readonly source: string;
  readonly type: TType;
}

