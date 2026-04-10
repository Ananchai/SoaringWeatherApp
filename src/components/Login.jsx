import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/planner');
  };

  return (
    <div className="bg-surface-container-lowest text-on-surface selection:bg-primary selection:text-on-primary-fixed min-h-screen flex flex-col">
      <header className="fixed top-0 w-full z-50 bg-transparent backdrop-blur-xl shadow-2xl shadow-sky-900/20 bg-slate-900/10 dark:bg-slate-50/5">
        <div className="flex items-center justify-between px-6 py-4 w-full">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-sky-700 dark:text-sky-400" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>flight_takeoff</span>
            <h1 className="text-lg font-black tracking-[0.2em] text-sky-800 dark:text-sky-500 font-['Inter'] uppercase">KINETIC HORIZON</h1>
          </div>
          <div className="hidden md:flex items-center gap-8 font-['Inter'] font-bold tracking-widest uppercase text-xs">
            <span className="text-slate-400 hover:opacity-80 transition-opacity cursor-pointer active:scale-95 duration-150">MISSION</span>
            <span className="text-slate-400 hover:opacity-80 transition-opacity cursor-pointer active:scale-95 duration-150">TELEMETRY</span>
            <span className="text-sky-400">AUTH</span>
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col md:flex-row min-h-screen">
        <section className="relative w-full h-[353px] md:h-screen md:w-1/2 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent z-10 md:bg-gradient-to-r"></div>
          <img alt="High contrast glider over mountains" className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAV83k_HkbUFqcmnErW3JyxOP9nCHlbpxr8dGiX_P3uCvH4bKDDMOOpDt3wd_4ulSe2GKyEvNpD4iFzGoxkrjxEswfaInD9oNnYxGoDErlIR4qeBC20lEkEXkdyrlQzqw1Ls0iDypmEEMm9mOTm3WMP0q_g_wszPnTz7lsJewURuJtM3ZK72YvBJrVMTBoagz9szuwr-rurb0dJDgPbHfTbyoE9-8uHfTG-8Q8BNjd9xLrvEln5U1Cfn6ejPzgpk8OLJRvKfRJYVE8" />
          <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-16">
            <div className="space-y-2">
              <span className="font-mono text-primary text-xs tracking-widest uppercase opacity-80">System Ready</span>
              <h2 className="font-headline font-black text-4xl md:text-6xl text-on-surface leading-none tracking-tighter">
                ASCEND TO <br/>NEW PEAKS.
              </h2>
            </div>
          </div>
        </section>

        <section className="w-full flex-grow md:w-1/2 flex items-center justify-center p-8 md:p-24 bg-surface-container-lowest">
          <motion.div 
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6 }}
             className="w-full max-w-md space-y-12"
          >
            <div className="space-y-4">
              <h3 className="text-on-surface font-headline font-bold text-2xl tracking-tight uppercase">Pilot Authentication</h3>
              <p className="text-on-surface-variant font-label text-sm leading-relaxed max-w-xs">
                Enter your credentials to synchronize with the Horizon Telemetry Network.
              </p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-8">
              <div className="space-y-6">
                <div className="group relative">
                  <label className="absolute -top-3 left-4 px-2 bg-surface-container-lowest text-[10px] font-mono tracking-widest text-secondary uppercase z-10">Pilot ID</label>
                  <div className="relative flex items-center bg-surface-container p-4 rounded-lg focus-within:bg-surface-bright transition-all duration-300">
                    <span className="material-symbols-outlined text-outline-variant mr-3">badge</span>
                    <input className="w-full bg-transparent border-none text-on-surface placeholder:text-outline-variant font-mono focus:ring-0 text-sm focus:outline-none" placeholder="AV-SPEC-000" type="text"/>
                  </div>
                </div>
                <div className="group relative">
                  <label className="absolute -top-3 left-4 px-2 bg-surface-container-lowest text-[10px] font-mono tracking-widest text-secondary uppercase z-10">Password</label>
                  <div className="relative flex items-center bg-surface-container p-4 rounded-lg focus-within:bg-surface-bright transition-all duration-300">
                    <span className="material-symbols-outlined text-outline-variant mr-3">lock</span>
                    <input className="w-full bg-transparent border-none text-on-surface placeholder:text-outline-variant font-mono focus:ring-0 text-sm focus:outline-none" placeholder="••••••••" type="password"/>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <button type="submit" className="w-full py-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary-fixed font-headline font-extrabold uppercase tracking-widest text-sm shadow-xl shadow-primary/10 active:scale-95 transition-transform hover:brightness-110">
                  Initialize Sequence
                </button>
                <div className="flex justify-between items-center px-2">
                  <button className="text-secondary text-[10px] font-mono uppercase tracking-tighter hover:text-primary transition-colors" type="button">Forgot Comm-Key?</button>
                  <button className="text-outline text-[10px] font-mono uppercase tracking-tighter hover:text-on-surface transition-colors" type="button">New Registration</button>
                </div>
              </div>
            </form>
            
            <div className="pt-8 border-t border-outline-variant/10 flex gap-8">
              <div className="flex flex-col">
                <span className="font-['Inter'] text-[10px] font-bold uppercase tracking-widest text-outline">Network</span>
                <span className="telemetry-font text-xl text-primary">ENCRYPTED</span>
              </div>
              <div className="flex flex-col">
                <span className="font-['Inter'] text-[10px] font-bold uppercase tracking-widest text-outline">Latency</span>
                <span className="telemetry-font text-xl text-on-surface">14ms</span>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="fixed bottom-0 w-full z-50 bg-[#070f13] border-t border-sky-900/20">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 py-3 w-full gap-4">
          <span className="font-['JetBrains_Mono'] text-[10px] tracking-tighter uppercase text-slate-500">© 2024 KINETIC HORIZON | AV-SPEC 8.1</span>
          <div className="flex gap-6">
            <span className="font-['JetBrains_Mono'] text-[10px] tracking-tighter uppercase text-slate-500 hover:text-sky-400 transition-colors cursor-pointer">SYSTEM STATUS</span>
            <span className="font-['JetBrains_Mono'] text-[10px] tracking-tighter uppercase text-slate-500 hover:text-sky-400 transition-colors cursor-pointer">LEGAL</span>
            <span className="font-['JetBrains_Mono'] text-[10px] tracking-tighter uppercase text-slate-500 hover:text-sky-400 transition-colors cursor-pointer">SUPPORT</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
