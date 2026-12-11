import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config();

const getSupabaseConfig = () => {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) {
    throw new Error("ENQUIRY_BACKEND_NOT_CONFIGURED");
  }
  return { url, serviceRoleKey };
};

async function postToSupabase(url, serviceRoleKey, path, body, failureCode) {
  let response;
  try {
    response = await fetch(`${url}/rest/v1/${path}`, {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify(body),
    });
  } catch (error) {
    console.error("Could not reach Supabase for an enquiry request", error);
    throw new Error("ENQUIRY_BACKEND_UNAVAILABLE");
  }

  if (!response.ok) {
    console.error("Supabase enquiry request failed", response.status);
    throw new Error(failureCode);
  }
  return response;
}

export async function saveEnquiry(data, clientHash) {
  const { url, serviceRoleKey } = getSupabaseConfig();
  const rateResponse = await postToSupabase(
    url,
    serviceRoleKey,
    "rpc/consume_enquiry_rate_limit",
    { p_client_hash: clientHash },
    "ENQUIRY_RATE_LIMIT_UNAVAILABLE",
  );
  const allowed = await rateResponse.json();
  if (allowed === false) throw new Error("ENQUIRY_RATE_LIMITED");
  if (allowed !== true) throw new Error("ENQUIRY_RATE_LIMIT_UNAVAILABLE");

  const enquiryResponse = await postToSupabase(
    url,
    serviceRoleKey,
    "enquiries?select=id",
    {
      full_name: data.full_name,
      phone: data.phone,
      email: data.email || null,
      state: data.state || null,
      service: data.service || null,
      message: data.message || null,
      system_spec: data.system_spec || null,
      source: data.source || null,
      status: "new",
    },
    "ENQUIRY_SUBMISSION_FAILED",
  );
  const [record] = await enquiryResponse.json();
  if (typeof record?.id !== "string") {
    console.error("Supabase accepted an enquiry without returning its id");
    throw new Error("ENQUIRY_SUBMISSION_FAILED");
  }
  return record.id;
}
