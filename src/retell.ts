interface RetellWebCallResponse {
  call_id: string;
  access_token: string;
  agent_id: string;
  call_status: string;
}

export async function createWebCall(agentId: string): Promise<RetellWebCallResponse> {
  const apiKey = import.meta.env.VITE_RETELL_API_KEY;

  if (!apiKey) {
    throw new Error("Retell API key not found");
  }

  const response = await fetch(
    "https://api.retellai.com/v2/create-web-call",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        agent_id: agentId,
      }),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to create call");
  }

  return response.json();
}
