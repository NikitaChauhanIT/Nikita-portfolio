"use client";

import React, { useState } from "react";
import { Terminal, CornerDownLeft } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export const DeveloperTerminal: React.FC = () => {
  const [history, setHistory] = useState<Array<{ cmd: string; output: string }>>([
    { cmd: "whoami", output: "Nikita Chauhan — Python Developer & AI/ML Enthusiast." },
    { cmd: "education", output: "B.Tech Information Technology Student\nDiploma in Information Technology" },
  ]);
  const [inputVal, setInputVal] = useState("");

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (trimmed === "clear") { setHistory([]); setInputVal(""); return; }
    const matched = PORTFOLIO_DATA.terminalCommands.find((item) => item.cmd === trimmed);
    const output = matched?.output ?? (trimmed === "help" ? "Available commands: whoami, skills, education, projects, clear" : `Command not found: "${cmd}". Type "help" for available commands.`);
    setHistory((prev) => [...prev, { cmd, output }]);
    setInputVal("");
  };

  return <section id="terminal" className="relative z-20 border-t border-white/10 bg-[#050505] px-6 py-20 sm:px-12 md:px-20 lg:px-28">
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="space-y-3"><div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-cyan-400 backdrop-blur-md"><Terminal className="h-3.5 w-3.5" /><span>Interactive Profile</span></div><h3 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase font-display">Developer <span className="text-cyan-400">Terminal.</span></h3><p className="max-w-xl text-sm sm:text-base font-light text-neutral-400">Browse the profile using the interactive terminal.</p></div>
      <div className="flex flex-wrap items-center gap-2"><span className="mr-2 text-xs font-mono text-neutral-500">Quick run:</span>{["whoami", "skills", "education", "projects", "clear"].map((cmd) => <button key={cmd} onClick={() => runCommand(cmd)} className="rounded-lg border border-white/10 bg-neutral-900/80 px-3 py-1 text-xs font-mono text-cyan-300 transition-colors hover:border-cyan-500/50 hover:bg-cyan-500/10">$ {cmd}</button>)}</div>
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#080808] font-mono text-xs shadow-[0_0_50px_rgba(0,229,255,0.08)] sm:text-sm">
        <div className="flex items-center justify-between border-b border-white/10 bg-neutral-950 px-4 py-3"><div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-red-500/80" /><span className="h-3 w-3 rounded-full bg-yellow-500/80" /><span className="h-3 w-3 rounded-full bg-green-500/80" /></div><span className="text-xs text-neutral-400">nikita@workstation:~</span><span className="text-[11px] font-bold text-cyan-400">PORTFOLIO</span></div>
        <div className="max-h-[360px] space-y-4 overflow-y-auto p-6">{history.map((item, idx) => <div key={idx} className="space-y-1"><div className="flex items-center gap-2 text-cyan-400"><span className="text-neutral-500">➜</span><span className="font-semibold text-brand-orange">nikita@dev</span><span className="text-neutral-500">:~$</span><span className="font-medium text-white">{item.cmd}</span></div><div className="whitespace-pre-wrap border-l-2 border-white/10 pl-4 font-sans text-xs leading-relaxed text-neutral-300 sm:font-mono">{item.output}</div></div>)}
          <div className="flex items-center gap-2 pt-2 text-cyan-400"><span className="text-neutral-500">➜</span><span className="font-semibold text-brand-orange">nikita@dev</span><span className="text-neutral-500">:~$</span><input value={inputVal} onChange={(event) => setInputVal(event.target.value)} onKeyDown={(event) => event.key === "Enter" && inputVal.trim() && runCommand(inputVal)} placeholder="type a command (try 'skills' or 'help')..." className="flex-1 bg-transparent font-mono text-xs text-white outline-none placeholder:text-neutral-600 sm:text-sm" /><button aria-label="Run command" onClick={() => inputVal.trim() && runCommand(inputVal)} className="text-neutral-500 hover:text-cyan-400"><CornerDownLeft className="h-4 w-4" /></button></div>
        </div>
      </div>
    </div>
  </section>;
};
