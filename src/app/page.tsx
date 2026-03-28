'use client';

import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({
    policy_type: 'Homeowners',
    policy_number: '',
    claimant_name: '',
    date: '',
    time: '',
    location: '',
    description: '',
    damages: '',
    estimated_amount: '',
    witnesses: '',
    first_report: '',
    first_responder: '',
    documents: '',
  });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white font-sans">
      <div className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-sm font-bold">📋</div>
          <div>
            <h1 className="text-lg font-semibold text-white">Insurance Claim Narrative Generator</h1>
            <p className="text-xs text-purple-400/80">Generate professional claim narratives with AI</p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
              <h2 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Policy & Incident Information</h2>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Policy Type</label>
                  <select name="policy_type" value={form.policy_type} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors">
                    <option>Homeowners</option>
                    <option>Auto</option>
                    <option>Property</option>
                    <option>Liability</option>
                    <option>Workers Comp</option>
                    <option>Health</option>
                    <option>Life</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Policy Number</label>
                  <input name="policy_number" value={form.policy_number} onChange={handleChange} required placeholder="POL-2024-XXXXX" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">Claimant Name</label>
                <input name="claimant_name" value={form.claimant_name} onChange={handleChange} required placeholder="John Smith" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Date of Incident</label>
                  <input name="date" value={form.date} onChange={handleChange} required type="date" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Time of Incident</label>
                  <input name="time" value={form.time} onChange={handleChange} placeholder="2:30 PM" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">Location of Incident</label>
                <input name="location" value={form.location} onChange={handleChange} required placeholder="742 Elm Street, Denver, CO" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">Description of Incident</label>
                <textarea name="description" value={form.description} onChange={handleChange} required rows={3} placeholder="Describe what happened in detail — conditions, sequence of events, actions taken..." className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none" />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">Damages/Injuries Sustained</label>
                <textarea name="damages" value={form.damages} onChange={handleChange} rows={2} placeholder="Structural damage to east wall, water damage to hardwood floors, personal property losses..." className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none" />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">Estimated Loss Amount</label>
                <input name="estimated_amount" value={form.estimated_amount} onChange={handleChange} placeholder="$45,000" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
              <h2 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Additional Details</h2>

              <div>
                <label className="block text-xs text-gray-400 mb-1">Witnesses</label>
                <textarea name="witnesses" value={form.witnesses} onChange={handleChange} rows={2} placeholder="Jane Doe (neighbor) - witnessed water entering through roof; Police Report #45231..." className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">First Report Filed</label>
                  <input name="first_report" value={form.first_report} onChange={handleChange} placeholder="Date: 2024-01-15" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">First Responder</label>
                  <input name="first_responder" value={form.first_responder} onChange={handleChange} placeholder="Denver Fire Dept, Engine 12" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">Supporting Documentation</label>
                <textarea name="documents" value={form.documents} onChange={handleChange} rows={2} placeholder="Photos of damage (24 images), police report #45231, contractor estimate from BuildRight LLC, medical records..." className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none" />
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating Narrative...
                </>
              ) : (
                <>✨ Generate Narrative</>
              )}
            </button>

            {error && (
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">{error}</div>
            )}
          </form>
        </div>

        <div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 min-h-[400px]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Generated Narrative</h2>
              {result && (
                <button onClick={() => navigator.clipboard.writeText(result)} className="text-xs text-gray-400 hover:text-purple-400 transition-colors">📋 Copy</button>
              )}
            </div>
            {result ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap leading-relaxed" dangerouslySetInnerHTML={{ __html: result.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>').replace(/\n/g, '<br/>') }} />
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                <span className="text-4xl mb-3">📄</span>
                <p className="text-sm text-center">Your generated narrative will appear here.<br/>Fill in the form and click Generate.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
