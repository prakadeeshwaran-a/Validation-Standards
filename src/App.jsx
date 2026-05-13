import React, { useState, useMemo } from 'react';
import standardsData from './data/standards.json';
import { ChevronDown, ChevronUp, Cpu, Gauge, Zap, Thermometer, ShieldCheck, Activity } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const StandardCard = ({ standard }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden transition-all duration-200 hover:shadow-md mb-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left p-4 focus:outline-none flex justify-between items-center group cursor-pointer"
        aria-expanded={isExpanded}
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded uppercase tracking-wider">
              {standard.code}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
            {standard.name}
          </h3>
          <p className="text-slate-600 text-sm mt-1 line-clamp-2">
            {standard.summary}
          </p>
        </div>
        <div className="ml-4 text-slate-400 group-hover:text-blue-500 transition-colors">
          {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </div>
      </button>

      {isExpanded && (
        <div className="p-4 bg-slate-50 border-t border-slate-200 animate-in slide-in-from-top-2 duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
              <section>
                <div className="flex items-center gap-2 text-blue-700 font-bold text-sm mb-2 uppercase tracking-wide">
                  <Activity size={16} />
                  Test Procedure
                </div>
                <p className="text-slate-700 text-sm bg-white p-3 rounded border border-slate-200 leading-relaxed">
                  {standard.details.testProcedure}
                </p>
              </section>

              <section>
                <div className="flex items-center gap-2 text-blue-700 font-bold text-sm mb-2 uppercase tracking-wide">
                  <Thermometer size={16} />
                  Environmental Conditions
                </div>
                <p className="text-slate-700 text-sm bg-white p-3 rounded border border-slate-200 leading-relaxed">
                  {standard.details.environmentalConditions}
                </p>
              </section>
            </div>

            <div className="space-y-4">
              <section>
                <div className="flex items-center gap-2 text-blue-700 font-bold text-sm mb-2 uppercase tracking-wide">
                  <Zap size={16} />
                  Voltage/Load Conditions
                </div>
                <p className="text-slate-700 text-sm bg-white p-3 rounded border border-slate-200 leading-relaxed">
                  {standard.details.voltageLoadConditions}
                </p>
              </section>

              <section>
                <div className="flex items-center gap-2 text-blue-700 font-bold text-sm mb-2 uppercase tracking-wide">
                  <ShieldCheck size={16} />
                  Acceptance Criteria
                </div>
                <p className="text-slate-700 text-sm bg-white p-3 rounded border border-slate-200 leading-relaxed">
                  {standard.details.acceptanceCriteria}
                </p>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function App() {
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [selectedComponentId, setSelectedComponentId] = useState(null);

  const selectedCategory = useMemo(() =>
    standardsData.categories.find(c => c.id === selectedCategoryId),
    [selectedCategoryId]
  );

  const selectedComponent = useMemo(() =>
    selectedCategory?.components.find(c => c.id === selectedComponentId),
    [selectedCategory, selectedComponentId]
  );

  const handleCategorySelect = (id) => {
    setSelectedCategoryId(id);
    setSelectedComponentId(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white shadow-lg shadow-blue-200">
              <Gauge size={28} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-none">TestStandard DB</h1>
              <p className="text-xs text-slate-500 font-medium mt-1 uppercase tracking-wider">Unmanned Systems Platform</p>
            </div>
          </div>
          <div className="hidden sm:block text-right">
             <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Version 1.0.0</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Selectors */}
          <div className="lg:col-span-4 space-y-6">
            <section>
              <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                1. Vehicle Category
              </h2>
              <div className="grid grid-cols-1 gap-2">
                {standardsData.categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategorySelect(cat.id)}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-lg border text-left transition-all cursor-pointer",
                      selectedCategoryId === cat.id
                        ? "bg-blue-50 border-blue-200 ring-2 ring-blue-500 ring-opacity-20"
                        : "bg-white border-slate-200 hover:border-blue-300 hover:bg-slate-50"
                    )}
                  >
                    <span className={cn(
                      "font-semibold",
                      selectedCategoryId === cat.id ? "text-blue-700" : "text-slate-700"
                    )}>
                      {cat.name.split(' (')[0]}
                    </span>
                    <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded uppercase pointer-events-none">
                      {cat.id}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {selectedCategory && (
              <section className="animate-in fade-in slide-in-from-left-4 duration-300">
                <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                  2. Component
                </h2>
                <div className="grid grid-cols-1 gap-2">
                  {selectedCategory.components.map((comp) => (
                    <button
                      key={comp.id}
                      onClick={() => setSelectedComponentId(comp.id)}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-lg border text-left transition-all cursor-pointer",
                        selectedComponentId === comp.id
                          ? "bg-blue-50 border-blue-200 ring-2 ring-blue-500 ring-opacity-20"
                          : "bg-white border-slate-200 hover:border-blue-300 hover:bg-slate-50"
                      )}
                    >
                      <div className={cn(
                        "p-1.5 rounded-md",
                        selectedComponentId === comp.id ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"
                      )}>
                        <Cpu size={16} />
                      </div>
                      <span className={cn(
                        "font-semibold",
                        selectedComponentId === comp.id ? "text-blue-700" : "text-slate-700"
                      )}>
                        {comp.name}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-8">
            {!selectedCategoryId ? (
              <div className="bg-white border-2 border-dashed border-slate-200 rounded-xl p-12 text-center">
                <div className="mx-auto w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4 border border-slate-100">
                   <Gauge size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">Welcome to the Test Standards Database</h3>
                <p className="text-slate-500 text-sm max-w-xs mx-auto">
                  Select a vehicle category and component from the left to view applicable testing standards.
                </p>
              </div>
            ) : !selectedComponentId ? (
               <div className="bg-white border-2 border-dashed border-slate-200 rounded-xl p-12 text-center animate-in fade-in duration-300">
                <div className="mx-auto w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-300 mb-4 border border-blue-100">
                   <Cpu size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">Select a Component</h3>
                <p className="text-slate-500 text-sm max-w-xs mx-auto">
                  Choose which component of the {selectedCategory.name} you want to inspect.
                </p>
              </div>
            ) : (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 leading-tight">
                      {selectedComponent.name} Standards
                    </h2>
                    <p className="text-slate-500 text-sm mt-1">
                      Found {selectedComponent.standards.length} applicable standards for {selectedCategory.name}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {selectedComponent.standards.map((std) => (
                    <StandardCard key={std.code} standard={std} />
                  ))}
                </div>

                {selectedComponent.standards.length === 0 && (
                   <div className="py-12 text-center">
                    <p className="text-slate-500">No standards found for this selection.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="mt-12 py-8 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">
            &copy; 2026 TestStandard Platform • Electric Propulsion Division
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
