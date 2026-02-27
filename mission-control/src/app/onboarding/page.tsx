'use client';
import { useState } from 'react';

const steps = [
  { id: 'org', title: 'Organization', description: 'Name + timezone' },
  { id: 'budget', title: 'Budget & Daily Cap', description: 'Set spend limits' },
  { id: 'platforms', title: 'Connect Platforms', description: 'X / Discord / Telegram' },
  { id: 'confirm', title: 'Review & Save', description: 'Activate account' }
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ orgName: '', timezone: '', dailyCap: 5 });

  const next = () => setStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prev = () => setStep((prev) => Math.max(prev - 1, 0));

  return (
    <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center p-6">
      <div className="w-full max-w-xl rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-[0_40px_80px_rgba(0,0,0,0.4)]">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-slate-400">
          <span>SOLO OS PRO</span>
          <span>Onboarding Wizard</span>
        </div>
        <div className="mt-6">
          <div className="flex gap-3 text-xs">
            {steps.map((s, idx) => (
              <div key={s.id} className={`flex-1 h-1 rounded-full ${idx <= step ? 'bg-cyan-400' : 'bg-white/10'}`} />
            ))}
          </div>
          <div className="mt-6">
            <h2 className="text-lg font-semibold">Step {step + 1}: {steps[step].title}</h2>
            <p className="text-sm text-slate-400">{steps[step].description}</p>
            <div className="mt-4 space-y-3">
              {step === 0 && (
                <>
                  <input
                    value={form.orgName}
                    onChange={(e) => setForm({ ...form, orgName: e.target.value })}
                    placeholder="Organization name"
                    className="w-full rounded-2xl bg-[#070D16] border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                  <input
                    value={form.timezone}
                    onChange={(e) => setForm({ ...form, timezone: e.target.value })}
                    placeholder="Timezone (e.g. America/New_York)"
                    className="w-full rounded-2xl bg-[#070D16] border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </>
              )}
              {step === 1 && (
                <>
                  <label className="text-sm text-slate-400">Daily budget cap ($)</label>
                  <input
                    type="number"
                    value={form.dailyCap}
                    onChange={(e) => setForm({ ...form, dailyCap: Number(e.target.value) })}
                    className="w-full rounded-2xl bg-[#070D16] border border-white/10 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  />
                </>
              )}
              {step === 2 && (
                <div className="space-y-2 text-sm text-slate-300">
                  <p>Connect these platforms later from Settings:</p>
                  <ul className="list-disc list-inside text-slate-400">
                    <li>X (Twitter) – posts & engagement</li>
                    <li>Discord – community automation</li>
                    <li>Telegram – notifications</li>
                  </ul>
                </div>
              )}
              {step === 3 && (
                <div className="text-sm text-slate-300 space-y-1">
                  <p><span className="text-slate-500">Organization:</span> {form.orgName || '(none)'} </p>
                  <p><span className="text-slate-500">Timezone:</span> {form.timezone || '(none)'} </p>
                  <p><span className="text-slate-500">Daily cap:</span> ${form.dailyCap.toFixed(2)}</p>
                </div>
              )}
            </div>
            <div className="mt-6 flex items-center justify-between">
              <button onClick={prev} className="px-4 py-2 text-xs rounded-full border border-white/10 text-slate-400 hover:bg-white/5" disabled={step === 0}>
                Back
              </button>
              {step < steps.length - 1 && (
                <button onClick={next} className="px-6 py-2 text-xs rounded-full bg-cyan-400 text-slate-900 font-semibold">
                  Continue
                </button>
              )}
              {step === steps.length - 1 && (
                <button className="px-6 py-2 text-xs rounded-full bg-emerald-400 text-slate-900 font-semibold">
                  Finish
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
