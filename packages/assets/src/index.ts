export type AssetKind = "brand" | "icon" | "illustration" | "media";

export interface AssetDescriptor {
  readonly alt: string;
  readonly kind: AssetKind;
  readonly path: string;
}

export const assetManifest = [] satisfies readonly AssetDescriptor[];

