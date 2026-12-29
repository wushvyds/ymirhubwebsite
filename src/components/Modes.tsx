import { useState } from 'react';
import { ChevronDown, Fish } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

type Mode = { q: string; a: string[] };

const ITEMS: Mode[] = [
  {
    q: 'Normal',
    a: ['For most rods. Casts, shakes and plays the reel bar for you.'],
  },
  {
    q: 'Pinion\u2019s Aria',
    a: ['Tracks the glowing bar and can catch the falling notes in the music minigame.'],
  },
  {
    q: 'Halibut Harpoon',
    a: ['Reads the reel by colour and catches the \u201c!\u201d marks. Lightly tested, so report any bugs.'],
  },
  {
    q: 'Blackfairy',
    a: ['Reels and plays the sword minigame, pressing your chosen key at the middle hole.'],
  },
  {
    q: 'Custom rods',
    a: ['Teach a new rod by picking colours or using pictures.'],
  },
  {
    q: 'Session report',
    a: ['Catch rate, fish per hour, rarity charts, best catches and estimated C$.'],
  },
  {
    q: 'Fish tracker',
    a: ['Count up to 3 mutations, fish or both.'],
  },
  {
    q: 'Simulation',
    a: ['A live picture of the reel with your last catch and session value.'],
  },
  {
    q: 'Themes',
    a: ['Includes Christmas and Snow, with animated scenery you can switch off.'],
  },
  {
    q: 'Discord',
    a: ['Catch messages and stat graphs, plus remote control with a bot.'],
  },
  {
    q: 'Before you start',
    a: ['Put your rod in slot 1, run Roblox in fullscreen and press \\ once to turn on UI navigation. Then press F8.'],
  },
];

function ModeRow({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: Mode;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`rounded-2xl border transition-colors duration-300 overflow-hidden ${
        isOpen
          ? 'bg-ink-900 border-accent-400/40'
          : 'bg-ink-900/60 border-ink-700/60 hover:border-ink-600'
      }`}
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
      >
        <span className="flex items-start gap-3.5">
          <span className="hidden sm:flex mt-0.5 w-7 h-7 shrink-0 items-center justify-center rounded-lg bg-ink-800 border border-ink-600/60 font-mono text-xs text-slate-500">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="font-display text-sm sm:text-base font-semibold text-slate-100">
            {item.q}
          </span>
        </span>
        <ChevronDown
          className={`w-5 h-5 shrink-0 text-slate-500 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-accent-300' : ''
          }`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
            {item.a.map((p) => (
              <p key={p} className="text-sm leading-relaxed text-slate-400 mb-3 last:mb-0">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Modes() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="modes" className="relative py-24 border-t border-ink-700/60">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[500px] h-[400px] bg-blueish-400/8 blur-[130px] rounded-full" />
      </div>

      <div className="relative max-w-3xl mx-auto px-6">
        <Reveal>
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink-600/70 bg-ink-800/60 px-4 py-1.5 text-xs font-medium text-slate-400">
              <Fish className="w-3.5 h-3.5" />
              Fisch mode
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-white">
              Pick your rod
            </h2>
            <p className="mt-3 text-slate-400">
              Choose the rod type that matches what you are holding. Dreambreaker,
              Requiem and Darkheart are also listed, but untested.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 space-y-3">
          {ITEMS.map((item, i) => (
            <Reveal key={item.q} delay={Math.min(i * 50, 200)}>
              <ModeRow
                item={item}
                index={i}
                isOpen={open === i}
                onToggle={() => setOpen(open === i ? null : i)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
