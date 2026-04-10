import React from 'react';
import { motion } from 'framer-motion';

export default function RoutePlanner() {
  return (
    <div className="bg-surface-container-lowest text-on-surface min-h-screen flex flex-col p-8">
      <header className="fixed top-0 w-full z-50 bg-transparent backdrop-blur-xl shadow-2xl shadow-sky-900/20 bg-slate-900/10 mb-8">
        <div className="flex items-center px-6 py-4 w-full">
          <span className="material-symbols-outlined text-primary mr-3">route</span>
          <h1 className="text-lg font-black tracking-widest text-primary font-['Inter'] uppercase">ROUTE PLANNER</h1>
        </div>
      </header>
      
      <main className="mt-24 max-w-4xl mx-auto w-full flex flex-col gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-8 rounded-lg"
        >
          <h2 className="text-2xl font-headline font-bold text-on-surface mb-2">Configure Flight Path</h2>
          <p className="text-on-surface-variant font-label text-sm mb-6">Select waypoints to calculate lift-to-drag telemetry along the route.</p>
          
          <div className="bg-surface-container p-6 rounded border border-outline-variant/30 flex justify-center items-center h-64">
             <p className="font-mono text-outline uppercase tracking-widest">Map Render Interface</p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
