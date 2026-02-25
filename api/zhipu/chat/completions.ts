import { SignJWT } from "jose";

const generateToken = async (apiKey: string): Promise<string> => {
  const [id, secret] = apiKey.split(".");
  if (!id || !secret) {
    throw new Error("Invalid API Key format");
  }

  const secretKey = new TextEncoder().encode(secret);

  return await new SignJWT({
    api_key: id,
    timestamp: Date.now(),
  })
    .setProtectedHeader({ alg: "HS256", sign_type: "SIGN" })
    .setExpirationTime("1h")
    .sign(secretKey);
};

type VercelRequest = {
  method?: string;
  body?: unknown;
};

type VercelResponse = {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (body?: string) => void;
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Allow", "POST");
    res.end("Method Not Allowed");
    return;
  }

  const apiKey = process.env.ZHIPU_API_KEY;
  if (!apiKey) {
    res.statusCode = 500;
    res.end("Missing ZHIPU_API_KEY");
    return;
  }

  let body: unknown;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    res.statusCode = 400;
    res.end("Invalid JSON body");
    return;
  }
  const token = await generateToken(apiKey);

  const upstreamResponse = await fetch("https://open.bigmodel.cn/api/paas/v4/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  const responseText = await upstreamResponse.text();
  res.statusCode = upstreamResponse.status;
  res.setHeader("content-type", upstreamResponse.headers.get("content-type") || "application/json");
  res.end(responseText);
}
