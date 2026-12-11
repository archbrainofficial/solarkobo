import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const enquiryInput = z.object({
  full_name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(6).max(40),
  email: z.string().trim().max(160).optional(),
  state: z.string().trim().max(60).optional(),
  service: z.string().trim().max(80).optional(),
  message: z.string().trim().max(2000).optional(),
  system_spec: z.string().trim().max(2000).optional(),
  source: z.string().trim().max(60).optional(),
});

export const createEnquiry = createServerFn({ method: "POST" })
  .validator((data) => enquiryInput.parse(data))
  .handler(async ({ data, context }) => {
    const record = await context.getBase44().entities.Enquiry.create({
      ...data,
      status: "new",
    });
    return { id: record.id };
  });