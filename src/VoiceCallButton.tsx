import { useState } from "react";
import { Phone, PhoneOff, Loader2 } from "lucide-react";
import { RetellWebClient } from "retell-client-js-sdk";
import { createWebCall } from "./retell";

interface Props {
  agentId: string;
  label?: string;
}

export default function VoiceCallButton({ agentId, label = "CALL CONCIERGE" }: Props) {
  const [status, setStatus] = useState<"idle" | "calling" | "connected">("idle");
  const [client, setClient] = useState<RetellWebClient | null>(null);

  const startCall = async () => {
    try {
      setStatus("calling");

      const data = await createWebCall(agentId);

      const webClient = new RetellWebClient();

      webClient.on("call_started", () => {
        setStatus("connected");
      });

      webClient.on("call_ended", () => {
        setStatus("idle");
        setClient(null);
      });

      webClient.on("error", () => {
        alert("Call error occurred. Please try again.");
        setStatus("idle");
      });

      await webClient.startCall({
        accessToken: data.access_token,
      });

      setClient(webClient);

    } catch (error) {
      console.error("Failed to start call:", error);
      alert("Failed to start call. Please check your configuration.");
      setStatus("idle");
    }
  };

  const endCall = () => {
    client?.stopCall();
    setClient(null);
    setStatus("idle");
  };

  if (status === "idle") {
    return (
      <button onClick={startCall} style={btnGold} className="call-button">
        <div style={iconWrapper}>
          <Phone size={22} strokeWidth={2.5} />
        </div>
        <span style={buttonText}>{label}</span>
      </button>
    );
  }

  if (status === "calling") {
    return (
      <button disabled style={btnConnecting} className="call-button">
        <div style={iconWrapper}>
          <Loader2 size={22} strokeWidth={2.5} className="spin" />
        </div>
        <span style={buttonText}>CONNECTING...</span>
      </button>
    );
  }

  return (
    <button onClick={endCall} style={btnRed} className="call-button pulse">
      <div style={iconWrapper}>
        <PhoneOff size={22} strokeWidth={2.5} />
      </div>
      <span style={buttonText}>END CALL</span>
    </button>
  );
}

const btnBase = {
  padding: "20px 48px",
  border: "2px solid #c9a962",
  borderRadius: "2px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "14px",
  fontSize: "15px",
  fontWeight: "600" as const,
  transition: "all 0.4s ease",
  boxShadow: "0 4px 20px rgba(201, 169, 98, 0.2)",
  position: "relative" as const,
  overflow: "hidden" as const,
  textTransform: "uppercase" as const,
  letterSpacing: "2px",
};

const btnGold = {
  ...btnBase,
  background: "#c9a962",
  color: "#0a0a0a",
};

const btnRed = {
  ...btnBase,
  background: "transparent",
  borderColor: "#dc2626",
  color: "#dc2626",
};

const btnConnecting = {
  ...btnBase,
  background: "rgba(201, 169, 98, 0.2)",
  borderColor: "rgba(201, 169, 98, 0.5)",
  color: "#c9a962",
  cursor: "not-allowed",
  opacity: 0.8,
};

const iconWrapper = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const buttonText = {
  letterSpacing: "2px",
};
