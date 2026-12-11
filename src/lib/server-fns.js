import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { saveEnquiry } from "@/lib/enquiries.server";

const enquiryInput = z.object({
  full_name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(6).max(40),
  email: z.string().trim().max(160).optional(),
  state: z.string().trim().max(60).optional(),
  service: z.string().trim().max(80).optional(),
  message: z.string().trim().max(2000).optional(),
  system_spec: z.string().trim().max(2000).optional(),
  source: z.string().trim().max(60).optional(),
}).strict();

async function getClientHash(request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const hostname = new URL(request.url).hostname;
  const localAddress = ["localhost", "127.0.0.1", "::1", "[::1]"].includes(hostname)
    ? "local-development"
    : null;
  const clientAddress =
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    localAddress;
  if (!clientAddress || clientAddress.length > 128) {
    throw new Error("ENQUIRY_RATE_LIMIT_UNAVAILABLE");
  }

  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(clientAddress),
  );
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export const createEnquiry = createServerFn({ method: "POST" })
  .validator((data) => enquiryInput.parse(data))
  .handler(async ({ data }) => {
    const clientHash = await getClientHash(getRequest());
    const id = await saveEnquiry(data, clientHash);
    return { id };
  });