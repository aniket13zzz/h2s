import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { Upload, Brain, Shield, BarChart3, FileText, Download, Sparkles, Zap, CheckCircle2 } from 'lucide-react';
import { DataRow, calculateFairnessMetrics, calculateCorrelations, FairnessResults } from './utils/fairnessMetrics';
import { applyReweighing, MitigationResult } from './utils/mitigation';
import { generateAIInsights, generateComplianceReport, AIInsight } from './utils/aiInsights';
import DataUpload from './components/DataUpload';
import Dashboard from './components/Dashboard';
import AIInsightsPanel from './components/AIInsightsPanel';
import MitigationPanel from './components/MitigationPanel';
import ComplianceReport from './components/ComplianceReport';

function App() {
  const [data, setData] = useState<DataRow[]>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [targetColumn, setTargetColumn] = useState<string>('');
  const [sensitiveAttribute, setSensitiveAttribute] = useState<string>('');
  const [fairnessResults, setFairnessResults] = useState<FairnessResults | null>(null);
  const [aiInsight, setAiInsight] = useState<AIInsight | null>(null);
  const [mitigationResult, setMitigationResult] = useState<MitigationResult | null>(null);
  const [correlations, setCorrelations] = useState<{ feature: string; correlation: number }[]>([]);
  const [activeTab, setActiveTab] = useState<'upload' | 'dashboard' | 'insights' | 'mitigation' | 'compliance'>('upload');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [fileName, setFileName] = useState<string>('');

  // Animated background particles
  useEffect(() => {
    const canvas = document.getElementById('particles') as HTMLCanvasElement;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
    
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1
      });
    }
    
    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        
        ctx.fillStyle = 'rgba(139, 92, 246, 0.3)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      
      requestAnimationFrame(animate);
    }
    
    animate();
  }, []);

  const handleFileUpload = (file: File) => {
    setFileName(file.name);
    setIsAnalyzing(true);
    
    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      complete: (results) => {
        const parsedData = results.data as DataRow[];
        const validData = parsedData.filter(row => Object.keys(row).length > 0 && Object.values(row).some(v => v !== null && v !== ''));
        
        if (validData.length === 0) {
          alert('No valid data found in CSV file');
          setIsAnalyzing(false);
          return;
        }
        
        setData(validData);
        const cols = Object.keys(validData[0] || {});
        setColumns(cols);
        
        // Auto-detect columns
        const targetCandidates = ['hired', 'approved', 'selected', 'outcome', 'target', 'label', 'decision'];
        const sensitiveCandidates = ['gender', 'race', 'ethnicity', 'age_group', 'sex', 'age'];
        
        const detectedTarget = cols.find(col => 
          targetCandidates.some(candidate => col.toLowerCase().includes(candidate))
        );
        const detectedSensitive = cols.find(col => 
          sensitiveCandidates.some(candidate => col.toLowerCase().includes(candidate))
        );
        
        if (detectedTarget) setTargetColumn(detectedTarget);
        if (detectedSensitive) setSensitiveAttribute(detectedSensitive);
        
        setIsAnalyzing(false);
        
        // Show success message
        setTimeout(() => {
          const msg = document.createElement('div');
          msg.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl z-50 animate-slideIn';
          msg.innerHTML = `
            <div class="flex items-center gap-3">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              <span class="font-semibold">File uploaded successfully! (${validData.length} rows)</span>
            </div>
          `;
          document.body.appendChild(msg);
          setTimeout(() => msg.remove(), 3000);
        }, 100);
      },
      error: (error) => {
        console.error('Error parsing CSV:', error);
        alert('Error parsing file. Please ensure it is a valid CSV with headers.');
        setIsAnalyzing(false);
      }
    });
  };

  const handleLoadSample = async () => {
    setFileName('sample_dataset.csv');
    setIsAnalyzing(true);
    
    const response = await fetch('/sample_dataset.csv');
    const text = await response.text();
    
    Papa.parse(text, {
      header: true,
      dynamicTyping: true,
      complete: (results) => {
        const parsedData = results.data as DataRow[];
        const validData = parsedData.filter(row => Object.keys(row).length > 0);
        
        setData(validData);
        const cols = Object.keys(validData[0] || {});
        setColumns(cols);
        setTargetColumn('hired');
        setSensitiveAttribute('gender');
        setIsAnalyzing(false);
      }
    });
  };

  const runAnalysis = () => {
    if (!data.length || !targetColumn || !sensitiveAttribute) {
      alert('Please upload data and select target and sensitive attributes');
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate processing delay for better UX
    setTimeout(() => {
      const results = calculateFairnessMetrics(data, targetColumn, sensitiveAttribute);
      setFairnessResults(results);
      
      const insight = generateAIInsights(results, sensitiveAttribute, targetColumn);
      setAiInsight(insight);
      
      const corr = calculateCorrelations(data, targetColumn);
      setCorrelations(corr);
      
      setIsAnalyzing(false);
      setActiveTab('dashboard');
    }, 800);
  };

  const applyMitigation = () => {
    if (!data.length || !targetColumn || !sensitiveAttribute) {
      alert('Please run analysis first');
      return;
    }

    setIsAnalyzing(true);
    
    setTimeout(() => {
      const result = applyReweighing(data, targetColumn, sensitiveAttribute);
      setMitigationResult(result);
      
      const results = calculateFairnessMetrics(result.mitigatedData, targetColumn, sensitiveAttribute);
      setFairnessResults(results);
      
      const insight = generateAIInsights(results, sensitiveAttribute, targetColumn);
      setAiInsight(insight);
      
      setIsAnalyzing(false);
    }, 1000);
  };

  const downloadReport = () => {
    if (!fairnessResults) return;
    
    const report = generateComplianceReport(fairnessResults, sensitiveAttribute, targetColumn);
    const blob = new Blob([report], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fairness-compliance-report.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#0a0118] text-white overflow-hidden relative">
      {/* Animated Background */}
      <canvas id="particles" className="fixed inset-0 pointer-events-none opacity-40" />
      
      {/* Gradient Overlays */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/20 pointer-events-none" />
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Main Content */}
      <div className="relative z-10">
        {/* Premium Header */}
        <header className="border-b border-white/5 bg-black/40 backdrop-blur-2xl sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur-lg opacity-75 animate-pulse" />
                  <div className="relative bg-gradient-to-br from-purple-600 to-blue-600 p-3 rounded-2xl">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-3xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                      FairLens AI
                    </h1>
                    <span className="px-2 py-0.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold rounded-full">
                      v2.0
                    </span>
                  </div>
                  <p className="text-sm text-purple-300 font-medium">AI-Powered Bias Detection & Mitigation</p>
                </div>
              </div>
              
              {fairnessResults && (
                <button
                  onClick={downloadReport}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white rounded-xl transition-all font-semibold shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:scale-105"
                >
                  <Download className="w-4 h-4" />
                  Export Report
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Premium Navigation */}
        <div className="max-w-7xl mx-auto px-6 mt-6">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {[
              { id: 'upload', label: 'Upload', icon: Upload, gradient: 'from-purple-600 to-pink-600' },
              { id: 'dashboard', label: 'Analytics', icon: BarChart3, gradient: 'from-blue-600 to-cyan-600' },
              { id: 'insights', label: 'AI Insights', icon: Brain, gradient: 'from-pink-600 to-rose-600' },
              { id: 'mitigation', label: 'Fix Bias', icon: Zap, gradient: 'from-green-600 to-emerald-600' },
              { id: 'compliance', label: 'Compliance', icon: FileText, gradient: 'from-orange-600 to-red-600' }
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`relative flex items-center gap-3 px-6 py-3.5 rounded-2xl transition-all whitespace-nowrap font-semibold group ${
                    isActive
                      ? 'bg-gradient-to-r ' + tab.gradient + ' text-white shadow-2xl shadow-purple-500/30 scale-105'
                      : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  {isActive && (
                    <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl" />
                  )}
                  <Icon className={`w-5 h-5 relative z-10 ${isActive ? '' : 'group-hover:scale-110 transition-transform'}`} />
                  <span className="relative z-10">{tab.label}</span>
                  {isActive && (
                    <Sparkles className="w-4 h-4 text-white/80 animate-pulse relative z-10" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading Overlay */}
        {isAnalyzing && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="bg-gradient-to-br from-purple-900/90 to-blue-900/90 p-8 rounded-3xl border border-purple-500/30 shadow-2xl">
              <div className="flex flex-col items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
                  <Sparkles className="w-6 h-6 text-purple-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                </div>
                <p className="text-white font-semibold text-lg">Analyzing Data...</p>
                <p className="text-purple-300 text-sm">Calculating fairness metrics</p>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 py-8">
          {activeTab === 'upload' && (
            <DataUpload
              onFileUpload={handleFileUpload}
              onLoadSample={handleLoadSample}
              data={data}
              columns={columns}
              targetColumn={targetColumn}
              sensitiveAttribute={sensitiveAttribute}
              onTargetChange={setTargetColumn}
              onSensitiveChange={setSensitiveAttribute}
              onRunAnalysis={runAnalysis}
              fileName={fileName}
            />
          )}

          {activeTab === 'dashboard' && fairnessResults && (
            <Dashboard
              fairnessResults={fairnessResults}
              correlations={correlations}
              data={data}
              sensitiveAttribute={sensitiveAttribute}
              targetColumn={targetColumn}
            />
          )}

          {activeTab === 'insights' && aiInsight && (
            <AIInsightsPanel insight={aiInsight} />
          )}

          {activeTab === 'mitigation' && (
            <MitigationPanel
              mitigationResult={mitigationResult}
              fairnessResults={fairnessResults}
              onApplyMitigation={applyMitigation}
            />
          )}

          {activeTab === 'compliance' && fairnessResults && (
            <ComplianceReport
              fairnessResults={fairnessResults}
              sensitiveAttribute={sensitiveAttribute}
              targetColumn={targetColumn}
            />
          )}
        </main>

        {/* Premium Footer */}
        <footer className="mt-20 border-t border-white/5 bg-black/40 backdrop-blur-2xl">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <p className="text-white/60 text-sm">
                  FairLens AI v2.0 - EEOC · EU AI Act · NYC LL144 Compliant
                </p>
              </div>
              <div className="flex items-center gap-6 text-sm text-white/60">
                <a href="#" className="hover:text-purple-400 transition-colors">Documentation</a>
                <a href="#" className="hover:text-purple-400 transition-colors">API</a>
                <a href="#" className="hover:text-purple-400 transition-colors">GitHub</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
