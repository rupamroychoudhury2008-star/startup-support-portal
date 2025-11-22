import PitchAssistant from "./components/PitchAssistant";
import Chat from "./components/Chat";

export default function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Startup Support Portal</h1>

      <h2>AI Pitch Support</h2>
      <PitchAssistant />

      <h2>Live Support Chat</h2>
      <Chat room="general" />
    </div>
  );
}
