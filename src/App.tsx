/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ArrowRight, 
  Layers, 
  Palette, 
  Code2, 
  Monitor, 
  Search, 
  ChevronRight,
  RefreshCw,
  Eye,
  Download,
  Info
} from 'lucide-react';
import { AppStage, DesignEngine, GeneratedSite, EngineOption } from './types';
import { ENGINES } from './constants';
import { generateWebsite } from './services/geminiService';
import { cn } from './lib/utils';

export default function App() {
  const [stage, setStage] = useState<AppStage>('landing');
  const [selectedEngine, setSelectedEngine] = useState<DesignEngine | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GeneratedSite | null>(null);

  const handleStart = () => setStage('selection');

  const handleSelectEngine = (engine: DesignEngine) => {
    setSelectedEngine(engine);
    setStage('builder');
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || !selectedEngine) return;
    setIsGenerating(true);
    try {
      const site = await generateWebsite(prompt, selectedEngine);
      setResult(site);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans selection:bg-purple-500/30 relative overflow-hidden">
      {/* Mesh Background */}
      <div className="mesh-gradient-1" />
      <div className="mesh-gradient-2" />
      
      <AnimatePresence mode="wait">
        {stage === 'landing' && (
          <LandingPage key="landing" onStart={handleStart} />
        )}
        {stage === 'selection' && (
          <SelectionPage 
            key="selection" 
            onSelect={handleSelectEngine} 
            onBack={() => setStage('landing')}
          />
        )}
        {stage === 'builder' && (
          <BuilderPage 
            key="builder"
            engine={ENGINES.find(e => e.id === selectedEngine)!}
            prompt={prompt}
            setPrompt={setPrompt}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
            result={result}
            onBack={() => setStage('selection')}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-12 flex flex-col items-center"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-[11px] uppercase tracking-widest font-bold"
      >
        Google SEO Optimized & Core Web Vitals Ready
      </motion.div>
      
      <motion.h1 
        className="text-6xl md:text-8xl font-extrabold text-center leading-[1.1] mb-8 max-w-4xl"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Превърнете идеите си в <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-300">Красиви Сайтове</span>
      </motion.h1>
      
      <motion.p 
        className="text-xl text-slate-400 text-center max-w-2xl mx-auto mb-12 leading-relaxed"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Най-мощният AI за уеб дизайн. Генерирайте перфектен CSS и структура само с едно изречение.
      </motion.p>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <button 
          onClick={onStart}
          className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-blue-500 text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-lg shadow-purple-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          Започни Сега
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>

      {/* Feature Grid */}
      <div className="grid md:grid-cols-3 gap-8 mt-32 w-full">
        {[
          { icon: <Palette />, title: "Aesthetic Engines", desc: "Select from curated design philosophies like Cyber Glass or Modern Editorial." },
          { icon: <Monitor />, title: "Live Preview", desc: "Instantly see your vision come to life in a high-fidelity interactive sandbox." },
          { icon: <Code2 />, title: "Clean Code", desc: "Production-ready Tailwind CSS that's as beautiful behind the scenes as it is on the screen." }
        ].map((f, i) => (
          <motion.div 
            key={f.title}
            className="p-8 rounded-[32px] bg-slate-900/40 backdrop-blur-xl border border-white/5 hover:border-purple-500/30 transition-colors"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 0.1 }}
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-6">
              {f.icon}
            </div>
            <h3 className="text-xl font-bold mb-3 italic">{f.title}</h3>
            <p className="text-slate-400 leading-relaxed text-sm">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function SelectionPage({ onSelect, onBack }: { onSelect: (e: DesignEngine) => void, onBack: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="relative z-10 max-w-6xl mx-auto px-6 py-24"
    >
      <div className="flex items-center justify-between mb-16">
        <div>
          <h2 className="text-4xl font-extrabold mb-2 italic tracking-tight">Избор на Двигател</h2>
          <p className="text-slate-400 text-lg">Pick the design philosophy that fits your brand.</p>
        </div>
        <button onClick={onBack} className="px-6 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all font-medium">Назад</button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {ENGINES.map((engine) => (
          <motion.button
            key={engine.id}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(engine.id)}
            className="flex flex-col text-left h-full group"
          >
            <div 
              className="aspect-[4/3] rounded-[32px] mb-6 overflow-hidden border border-white/10 shadow-2xl relative transition-all group-hover:border-purple-500/50"
              style={{ backgroundColor: engine.previewColor }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-black/30" />
              <div className="absolute inset-0 bg-purple-600/0 group-hover:bg-purple-600/10 transition-colors" />
              <div className="absolute bottom-6 right-6 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 opacity-0 group-hover:opacity-100 transition-all">
                <ChevronRight size={20} className="text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-2 italic pr-4">{engine.name}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{engine.description}</p>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

function BuilderPage({ 
  engine, 
  prompt, 
  setPrompt, 
  onGenerate, 
  isGenerating, 
  result,
  onBack
}: { 
  engine: EngineOption,
  prompt: string,
  setPrompt: (v: string) => void,
  onGenerate: () => void,
  isGenerating: boolean,
  result: GeneratedSite | null,
  onBack: () => void
}) {
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');

  const srcDoc = result ? `
    <!DOCTYPE html>
    <html>
      <head>
        <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=JetBrains+Mono&display=swap" rel="stylesheet">
        <style>
          body { font-family: 'Inter', sans-serif; background: white; color: #1e293b; }
          ${result.css}
        </style>
      </head>
      <body>
        ${result.html}
      </body>
    </html>
  ` : '';

  return (
    <div className="h-screen flex flex-col overflow-hidden relative z-10">
      {/* Header */}
      <header className="h-20 px-8 border-b border-white/5 flex items-center justify-between bg-slate-900/50 backdrop-blur-2xl shrink-0">
        <div className="flex items-center gap-6">
          <button onClick={onBack} className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-slate-300 transition-colors">
            <ChevronRight className="rotate-180" size={20} />
          </button>
          <div className="h-10 w-px bg-white/10" />
          <div>
            <span className="text-[10px] font-bold text-purple-400 uppercase tracking-[0.2em]">{engine.name}</span>
            <h1 className="text-lg font-bold italic tracking-tight">ENGINE WORKSTATION</h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {result && (
            <>
              <button 
                onClick={() => setActiveTab(activeTab === 'preview' ? 'code' : 'preview')}
                className={cn(
                  "flex items-center gap-2 px-6 py-2.5 rounded-2xl text-sm font-bold transition-all border",
                  activeTab === 'code' 
                    ? "bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-500/20" 
                    : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                )}
              >
                {activeTab === 'preview' ? <Code2 size={18} /> : <Eye size={18} />}
                {activeTab === 'preview' ? 'Code View' : 'Live View'}
              </button>
              <button className="p-3 bg-white/5 border border-white/10 hover:bg-white/10 rounded-2xl text-slate-300 transition-colors tooltip" title="Download Source">
                <Download size={20} />
              </button>
            </>
          )}
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Sidebar Controls */}
        <aside className="w-[440px] border-r border-white/5 bg-slate-950/30 backdrop-blur-3xl p-8 flex flex-col gap-8 overflow-y-auto">
          <section>
            <div className="flex items-center justify-between mb-4">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Описание на Проекта</label>
              <span className="text-[9px] font-mono text-slate-700 uppercase">PROMPT_v4.2</span>
            </div>
            <div className="relative">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Опишете Вашия стил... Напр: Модерен сайт за архитектурно студио..."
                className="w-full h-56 p-5 rounded-[24px] bg-slate-950/50 border border-white/10 focus:border-purple-500/50 focus:ring-0 resize-none text-white placeholder:text-slate-600 transition-all text-sm leading-relaxed"
              />
              <div className="absolute bottom-4 right-4 text-[10px] text-slate-600 font-mono italic opacity-50">GPT-4_DESIGN_READY</div>
            </div>
            <p className="text-[11px] text-slate-500 mt-3 flex items-center gap-2 italic">
              <Info size={12} className="text-purple-500" /> Използвайте детайлни описания за по-добър резултат.
            </p>
          </section>

          <button 
            onClick={onGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-blue-500 text-white py-5 rounded-[24px] font-bold text-lg disabled:opacity-30 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98] transition-all shadow-2xl shadow-purple-900/20"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="animate-spin text-purple-200" size={24} />
                <span className="animate-pulse">ENGINES FIRING...</span>
              </>
            ) : (
              <>
                <Sparkles size={24} />
                ГЕНЕРИРАЙ МАГИЯ
              </>
            )}
          </button>

          {result && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-purple-500/10 p-6 rounded-[24px] border border-purple-500/20"
            >
              <h4 className="text-[11px] font-bold text-purple-400 mb-2 flex items-center gap-2 uppercase tracking-widest">
                <Layers size={14} /> Designer's Insights
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed italic pr-2">
                "{result.explanation}"
              </p>
            </motion.div>
          )}

          <div className="mt-auto pt-8 border-t border-white/5 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex -space-x-2">
                <div className="w-7 h-7 rounded-full border-2 border-slate-900 bg-slate-700"></div>
                <div className="w-7 h-7 rounded-full border-2 border-slate-900 bg-slate-600"></div>
                <div className="w-7 h-7 rounded-full border-2 border-slate-900 bg-slate-500"></div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">AI Engine Online</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg" style={{ backgroundColor: engine.previewColor }}>
                <div className="w-5 h-5 rounded-full bg-white/30 backdrop-blur ring-1 ring-white/50" />
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold truncate italic tracking-tight">{engine.name}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">{engine.id}</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <section className="flex-1 p-8 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {!result && !isGenerating && (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center max-w-sm mx-auto"
              >
                <div className="w-24 h-24 bg-white/5 rounded-[32px] border border-white/10 backdrop-blur-2xl flex items-center justify-center text-purple-500 mb-8 shadow-2xl">
                  <Monitor size={48} />
                </div>
                <h3 className="text-2xl font-bold mb-4 italic tracking-tight">В очакване на проект</h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  Въведете детайлно описание в полето отляво и изберете "Генерирай Магия", за да започне изграждането.
                </p>
              </motion.div>
            )}

            {isGenerating && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center"
              >
                <div className="relative mb-16">
                   <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="w-40 h-40 rounded-full border-2 border-dashed border-purple-500/30"
                   />
                   <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div 
                      animate={{ scale: [1, 1.15, 1], rotate: [0, 90, 180, 270, 360] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="w-16 h-16 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-2xl shadow-2xl shadow-purple-600/30 flex items-center justify-center text-white"
                    >
                      <Sparkles size={32} />
                    </motion.div>
                   </div>
                </div>
                <h3 className="text-4xl font-extrabold italic tracking-tight mb-4">Архитектиране...</h3>
                <div className="flex flex-col gap-2">
                  <p className="text-slate-400 text-sm tracking-[0.2em] font-bold uppercase opacity-60">Harmonizing color palettes</p>
                  <p className="text-slate-500 text-sm tracking-[0.2em] font-bold uppercase opacity-40">Calculating whitespace rhythm</p>
                  <p className="text-purple-400 italic font-mono text-xs mt-4">Applying {engine.name} logic</p>
                </div>
              </motion.div>
            )}

            {result && !isGenerating && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full w-full bg-slate-900 rounded-[40px] shadow-2xl border border-white/10 overflow-hidden relative flex flex-col"
              >
                {activeTab === 'preview' ? (
                  <iframe 
                    srcDoc={srcDoc}
                    className="w-full h-full border-none bg-white"
                    title="Live Preview"
                  />
                ) : (
                  <div className="flex-1 overflow-auto p-10 font-mono text-sm bg-slate-950 text-slate-400">
                    <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/5">
                      <div className="w-3 h-3 rounded-full bg-red-500/50" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                      <div className="w-3 h-3 rounded-full bg-green-500/50" />
                      <span className="text-[10px] text-slate-600 uppercase ml-4 tracking-[0.3em]">Source / Rendered Code</span>
                    </div>
                    <pre className="whitespace-pre-wrap leading-relaxed">
                      <code className="text-purple-400 font-bold block mb-4">// HTML STRUCTURE</code>
                      {result.html}
                      {"\n\n"}
                      <code className="text-purple-400 font-bold block mb-4">// AUXILIARY CSS</code>
                      {result.css}
                    </pre>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>
      
      {/* Footer Info Bar */}
      <footer className="h-14 px-8 border-t border-white/5 bg-slate-950/20 backdrop-blur-md flex justify-between items-center text-[10px] text-slate-600 font-bold uppercase tracking-[0.2em]">
        <div className="flex gap-8">
          <span>Clean Code</span>
          <span>Responsive Design</span>
          <span>Core Web Vitals Ready</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-purple-500/50 italic font-mono lowercase">v1.2.4-stable</span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <span className="text-slate-500">System Ready</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
