import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const clientIp =
      (req.headers["x-forwarded-for"] as string)?.split(",")[0] || "0.0.0.0";

    const response = await fetch(`http://ip-api.com/json/${clientIp}`);
    const data = await response.json();

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}