/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

interface RequestBody {
  args: {
    to: string;
    message: string;
  };
}
export interface Env {
  TWILIO_PHONE: string;
  TWILIO_SID: string;
  TWILIO_AUTH_TOKEN: string;
}


export default {
	async fetch(request, env, ctx): Promise<Response> {
	 if (request.method !== "POST") {
      return new Response("Only POST requests allowed", { status: 405 });
    }
	try {
	const body = (await request.json()) as RequestBody;
    const { to, message } = body.args;

    const formData = new FormData();
    formData.append("To", to);
  // Ensure no secrets are hardcoded. Use environment variables only.
  formData.append("From", env.TWILIO_PHONE);
    formData.append("Body", message);
		  const response = await fetch(
  // Use environment variable for Twilio SID
  `https://api.twilio.com/2010-04-01/Accounts/${env.TWILIO_SID}/Messages.json`,
      {
        method: "POST",
        headers: {
          // Use environment variables for Twilio SID and Auth Token
          Authorization: `Basic ${btoa(
            `${env.TWILIO_SID}:${env.TWILIO_AUTH_TOKEN}`
          )}`,
        },
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error("SMS failed");
    }

    return Response.json({ result: "SMS sent successfully" });	
	} catch (error) {
		return new Response("Failed to send SMS", { status: 500 });
	}	
  },
	// 	return new Response("Hello World!");
	// },
} satisfies ExportedHandler<Env>;





