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
	const TWILIO_PHONE: string = "TWILIO_PHONE_REMOVED";
   	const TWILIO_SID: string = "TWILIO_SID_REMOVED";
  	const TWILIO_AUTH_TOKEN: string = "TWILIO_AUTH_TOKEN_REMOVED";
	const body = (await request.json()) as RequestBody;
    const { to, message } = body.args;

    const formData = new FormData();
    formData.append("To", to);
    formData.append("From", TWILIO_PHONE);
    formData.append("Body", message);
		  const response = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_SID}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${btoa(
            `${TWILIO_SID}:${TWILIO_AUTH_TOKEN}`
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


// curl 'https://api.twilio.com/2010-04-01/Accounts/TWILIO_SID_REMOVED/Messages.json' -X POST \
// --data-urlencode 'To=+18777804236' \
// --data-urlencode 'From=TWILIO_PHONE_REMOVED' \
// --data-urlencode 'Body=testing' \
// -u TWILIO_SID_REMOVED:TWILIO_AUTH_TOKEN_REMOVED


