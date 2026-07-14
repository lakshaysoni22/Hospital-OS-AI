export type QueryKeySegment = number | string;

export function createQueryKey(...segments: readonly QueryKeySegment[]): readonly QueryKeySegment[] {
  return segments;
}

