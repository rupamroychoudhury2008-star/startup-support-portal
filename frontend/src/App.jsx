import PitchAssistant from "./components/PitchAssistant";
import Chat from "./components/Chat";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 font-sans selection:bg-cyan-500/30">
      {/* Background Decorative Blobs */}
      <div className="fixed top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="fixed top-0 -right-4 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="relative max-w-6xl mx-auto p-6 lg:p-12">
        {/* Header Section */}
        <header className="mb-12 border-b border-slate-700/50 pb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Startup Support Portal
          </h1>
          <p className="mt-4 text-slate-400 text-lg">
            Empowering your vision with AI-driven insights and real-time collaboration.
          </p>
        </header>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* AI Pitch Support - Large Section */}
          <section className="lg:col-span-8 bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 shadow-2xl overflow-hidden relative group">
            <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">🚀</div>
              <h2 className="text-2xl font-bold text-white">AI Pitch Support</h2>
            </div>
            <PitchAssistant />
          </section>

          {/* Live Support Chat - Sidebar Style */}
          <section className="lg:col-span-4 flex flex-col h-full bg-slate-900/60 backdrop-blur-md border border-slate-700/50 rounded-2xl shadow-xl">
            <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <h2 className="text-lg font-semibold">Live Support</h2>
              </div>
              <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">Room: General</span>
            </div>
            
            <div className="flex-grow p-4 min-h-[400px]">
              <Chat room="general" />
            </div>
          </section>

        </div>

        {/* Footer Info */}
        <footer className="mt-12 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Startup Portal • Built for Scale
        </footer>
      </div>
    </div>
  );
}
