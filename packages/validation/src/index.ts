import { z } from "zod";

export const entityIdSchema = z.string().min(1);
export const isoDateTimeSchema = z.string().datetime();
export const requestIdSchema = z.string().min(1);

export const apiMetaSchema = z.object({
  requestId: requestIdSchema,
  timestamp: isoDateTimeSchema
});

export const cursorPageSchema = <TItem extends z.ZodTypeAny>(itemSchema: TItem) =>
  z.object({
    items: z.array(itemSchema),
    nextCursor: z.string().optional()
  });

export { z };

