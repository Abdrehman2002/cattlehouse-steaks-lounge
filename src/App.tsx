import VoiceCallButton from "./VoiceCallButton";
import { Utensils } from "lucide-react";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <div className="background-overlay"></div>

      <div className="content">
        {/* Compact Header */}
        <section className="hero-section">
          <div className="brand-logo">
            <Utensils size={32} strokeWidth={2} />
          </div>
          <h1 className="main-title">CATTLE STEAK HOUSE</h1>
          <div className="tagline">
            <span>EAT • DRINK • CHILL</span>
          </div>
        </section>

        {/* Main Message */}
        <section className="message-section">
          <h2 className="headline">Still Missing Calls During Dinner Rush?</h2>
          <p className="problem">Every missed call is lost revenue. Peak hours create chaos.</p>
          <h3 className="solution">What If Every Call Was Answered Instantly?</h3>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="button-group">
            <div className="button-container">
              <VoiceCallButton agentId="agent_327ca58b4854808b77e7fc1351" label="CALL CONCIERGE (ENGLISH)" />
              <p className="button-subtitle">English support • Reservations & menu guidance</p>
            </div>
            <div className="button-container">
              <VoiceCallButton agentId="agent_22c9ddc0fce0a453fab8242c52" label="ПОЗВОНИТЬ КОНСЬЕРЖУ" />
              <p className="button-subtitle">Поддержка на русском языке • Бронирование и меню</p>
            </div>
            <div className="button-container">
              <VoiceCallButton agentId="agent_c6e6edc643deb0aea7fd380a05" label="کانسیرج کو کال کریں" />
              <p className="button-subtitle">اردو میں مدد • ریزرویشن اور مینو</p>
            </div>
          </div>
          <p className="cta-note">Experience our 24/7 AI Concierge in your preferred language</p>
        </section>

        <footer className="footer">
          <p>Powered by AI Voice Technology</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
