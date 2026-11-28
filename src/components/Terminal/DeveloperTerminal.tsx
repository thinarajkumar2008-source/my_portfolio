import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolio';

interface TerminalEntry {
  id: number;
  command: string;
  lines: string[];
}

const QUICK_COMMANDS = ['whoami', 'skills', 'projects', 'education', 'contact', 'help'];

function resolveCommand(raw: string): string[] {
  const cmd = raw.trim().toLowerCase();

  switch (cmd) {
    case 'whoami':
      return [
        PORTFOLIO_PROFILE.fullName,
        'Aspiring Software Engineer',
        'B.Tech Information Technology',
        'Kongu Engineering College',
      ];
    case 'skills':
      return [
        'Java | C | C++',
        'HTML5 | CSS3 | JavaScript | React.js',
        'Node.js | PHP',
        'MySQL | MongoDB',
        'Git | GitHub | Visual Studio Code',
      ];
    case 'projects':
      return [
        'SMARTKART',
        'ARTIVA',
        'TRAVELMIND AI',
        'PEERLAND',
        'FLOODWISE AI',
        'STUDENT EVALUATION SYSTEM',
      ];
    case 'education':
      return [
        'Kongu Engineering College',
        'Bachelor of Technology — Information Technology',
        '2025–2029 | Tamil Nadu, India',
      ];
    case 'contact':
      return [
        `GitHub: ${PORTFOLIO_PROFILE.githubHandle}`,
        `Portfolio: ${PORTFOLIO_PROFILE.portfolioDomain}`,
        PORTFOLIO_PROFILE.email
          ? `Email: ${PORTFOLIO_PROFILE.email}`
          : 'Email: Use the Contact Form below to send a message',
      ];
    case 'help':
      return [
        'Available commands:',
        '  whoami     — Developer identity & institution',
        '  skills     — Core programming & web stack',
        '  projects   — Featured builds',
        '  education  — Academic journey',
        '  contact    — GitHub & portfolio links',
        '  clear      — Clear terminal output',
      ];
    default:
      return [`Command not found: "${raw.trim()}". Type "help" for available commands.`];
  }
}

export const DeveloperTerminal: React.FC = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: 'whoami',
      lines: resolveCommand('whoami'),
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  const runCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;
    if (trimmed.toLowerCase() === 'clear') {
      setHistory([]);
      return;
    }
    setHistory((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        command: trimmed,
        lines: resolveCommand(trimmed),
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <section className="relative overflow-hidden bg-[#0A1A2A] py-20 sm:py-24">
      <div className="hairline-divider mx-auto mb-16 max-w-6xl opacity-85" />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-[0.3em] text-[#C9A24D]">
              06 // Interactive CLI
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              DEVELOPER <span className="text-[#C9A24D]">TERMINAL.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="rounded-full border border-[#C9A24D]/35 bg-[#17324A] px-3 py-1 font-mono-code text-[11px] text-white transition-colors hover:border-[#C9A24D] hover:text-[#C9A24D]"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          onClick={() => inputRef.current?.focus()}
          className="overflow-hidden rounded-3xl border border-[#C9A24D]/35 bg-[#0F2238] shadow-[0_24px_60px_rgba(4,3,7,0.45)]"
        >
          <div className="flex items-center justify-between border-b border-[#C9A24D]/20 bg-[#17324A] px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400/80" />
              <span className="h-3 w-3 rounded-full bg-[#C9A24D]" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            </div>
            <div className="flex items-center gap-2 font-mono-code text-[11px] text-white/85">
              <TerminalIcon className="h-3.5 w-3.5 text-[#C9A24D]" />
              <span>thina@thina-dev: ~</span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setHistory([]);
              }}
              className="font-mono-code text-[10px] uppercase tracking-wider text-[#C9A24D] hover:text-white"
            >
              Clear
            </button>
          </div>

          <div className="max-h-[340px] min-h-[230px] overflow-y-auto bg-[#040307]/60 p-5 sm:p-6 font-mono-code text-xs sm:text-sm space-y-4">
            <p className="text-white/80">
              Welcome to <span className="text-[#C9A24D]">THINA.DEV</span> interactive shell. Type{' '}
              <span className="text-white">help</span> or click a command above.
            </p>

            {history.map((entry) => (
              <div key={entry.id} className="space-y-1.5">
                <div className="flex items-center gap-2 text-white">
                  <span className="text-[#C9A24D]">thina@dev:~$</span>
                  <span>{entry.command}</span>
                </div>
                <div className="pl-4 space-y-0.5 text-white/85">
                  {entry.lines.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </div>
              </div>
            ))}

            <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
              <label htmlFor="terminal-input" className="shrink-0 text-[#C9A24D]">
                thina@dev:~$
              </label>
              <input
                ref={inputRef}
                id="terminal-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command (whoami, skills, projects, help)..."
                autoComplete="off"
                className="w-full bg-transparent text-white placeholder-slate-400 outline-none"
              />
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
