"use client";

import { MemoizedSignatureDigitalTwinCanvas } from "../../digital-twin/components/signature-digital-twin-canvas";

interface DigitalTwinSceneProps {
  readonly active: boolean;
  readonly reducedMotion: boolean;
}

export function DigitalTwinScene({ active, reducedMotion }: DigitalTwinSceneProps) {
  return (
    <MemoizedSignatureDigitalTwinCanvas
      active={active}
      className="h-full min-h-[520px] overflow-hidden rounded-[30px] bg-slate-950 lg:min-h-[660px]"
      reducedMotion={reducedMotion}
      variant="hero"
    />
  );
}
