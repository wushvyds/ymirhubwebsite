import { useState } from 'react';
import { RELEASES } from '@/components/changelogData';

export function WhatsNew() {
  const [version, setVersion] = useState(RELEASES[0].version);
  const release = RELEASES.find((r) => r.version === version) ?? RELEASES[0];

  return (
    <section id="updates" className="relative py-24 border-t border-ink-700/60">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">What&rsquo;s new</h2>
        <p className="mt-3 text-slate-400">Coming soon: a Lullaby rod type.</p>

        <div className="mt-8 flex flex-wrap gap-2">
          {RELEASES.map((r) => (
            <button
              key={r.version}
              type="button"
              aria-pressed={r.version === version}
              onClick={() => setVersion(r.version)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                r.version === version
                  ? 'bg-accent-400 text-ink-950'
                  : 'bg-ink-800 text-slate-400 hover:text-white'
              }`}
            >
              v{r.version}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-2xl bg-ink-900 border border-ink-700/60 p-6 sm:p-8 space-y-6">
          {release.groups.map((g) => (
            <div key={g.title}>
              <h3 className="font-display font-semibold text-white">{g.title}</h3>
              <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-slate-400 marker:text-accent-400">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
