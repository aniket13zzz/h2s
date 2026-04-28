import { Upload, FileSpreadsheet, Play, Sparkles, Database, CheckCircle } from 'lucide-react';
import { DataRow } from '../utils/fairnessMetrics';

interface DataUploadProps {
  onFileUpload: (file: File) => void;
  onLoadSample: () => void;
  data: DataRow[];
  columns: string[];
  targetColumn: string;
  sensitiveAttribute: string;
  onTargetChange: (value: string) => void;
  onSensitiveChange: (value: string) => void;
  onRunAnalysis: () => void;
  fileName?: string;
}

export default function DataUpload({
  onFileUpload,
  onLoadSample,
  data,
  columns,
  targetColumn,
  sensitiveAttribute,
  onTargetChange,
  onSensitiveChange,
  onRunAnalysis,
  fileName
}: DataUploadProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileUpload(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.name.endsWith('.csv')) {
      onFileUpload(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Upload Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-900/40 via-blue-900/40 to-pink-900/40 border border-purple-500/20 p-8">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40" />
        
        <div className="relative">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl">
              <Upload className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Upload Your Dataset</h2>
              <p className="text-purple-300 text-sm">CSV files with headers supported · Max 10MB</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Premium File Upload */}
            <label
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              className="group relative block"
            >
              <input
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                className="hidden"
              />
              
              <div className="relative overflow-hidden cursor-pointer rounded-2xl border-2 border-dashed border-purple-500/30 hover:border-purple-500/60 bg-black/20 hover:bg-black/40 transition-all p-10 text-center group-hover:scale-[1.02]">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative">
                  <div className="mx-auto w-16 h-16 mb-4 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-purple-500/30">
                    <FileSpreadsheet className="w-8 h-8 text-white" />
                  </div>
                  
                  <p className="text-white font-semibold text-lg mb-2">
                    Drop CSV here or click to browse
                  </p>
                  <p className="text-purple-300 text-sm">
                    Supports hiring, lending, admission datasets
                  </p>
                  
                  {fileName && (
                    <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-green-600/20 border border-green-500/30 rounded-xl">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-green-300 text-sm font-medium">{fileName}</span>
                    </div>
                  )}
                </div>
              </div>
            </label>

            {/* Premium Sample Data */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 p-8 group hover:border-blue-500/50 transition-all cursor-pointer" onClick={onLoadSample}>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-cyan-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl shadow-lg shadow-blue-500/30">
                    <Database className="w-5 h-5 text-white" />
                  </div>
                  <Sparkles className="w-5 h-5 text-blue-400 animate-pulse" />
                </div>
                
                <h3 className="text-white font-bold text-xl mb-2">Try Sample Dataset</h3>
                <p className="text-blue-200 text-sm mb-6">
                  Pre-loaded hiring dataset with 50 samples to explore FairLens AI instantly
                </p>
                
                <div className="grid grid-cols-2 gap-3 mb-6 text-sm">
                  <div className="bg-white/10 rounded-lg p-3">
                    <p className="text-blue-300 text-xs mb-1">Samples</p>
                    <p className="text-white font-bold">50 rows</p>
                  </div>
                  <div className="bg-white/10 rounded-lg p-3">
                    <p className="text-blue-300 text-xs mb-1">Features</p>
                    <p className="text-white font-bold">6 columns</p>
                  </div>
                </div>
                
                <button className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-xl transition-all font-semibold shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 group-hover:scale-105">
                  Load Sample Data
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Configuration Panel */}
      {data.length > 0 && (
        <>
          <div className="rounded-3xl bg-gradient-to-br from-slate-900/60 to-slate-800/60 border border-white/10 p-8 backdrop-blur-xl shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-purple-400" />
              Configure Analysis
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Premium Target Column Selector */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-white font-semibold">
                  <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-sm">1</span>
                  Target Column (Outcome)
                </label>
                <select
                  value={targetColumn}
                  onChange={(e) => onTargetChange(e.target.value)}
                  className="w-full px-4 py-3.5 bg-black/40 border border-purple-500/30 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all backdrop-blur-sm hover:border-purple-500/50"
                >
                  <option value="" className="bg-slate-900">Select target column...</option>
                  {columns.map(col => (
                    <option key={col} value={col} className="bg-slate-900">
                      {col}
                    </option>
                  ))}
                </select>
                <p className="text-purple-300 text-sm flex items-center gap-2">
                  <span className="w-1 h-1 bg-purple-400 rounded-full" />
                  Binary outcome (hired, approved, admitted)
                </p>
              </div>

              {/* Premium Sensitive Attribute Selector */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-white font-semibold">
                  <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-sm">2</span>
                  Sensitive Attribute (Protected)
                </label>
                <select
                  value={sensitiveAttribute}
                  onChange={(e) => onSensitiveChange(e.target.value)}
                  className="w-full px-4 py-3.5 bg-black/40 border border-blue-500/30 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all backdrop-blur-sm hover:border-blue-500/50"
                >
                  <option value="" className="bg-slate-900">Select sensitive attribute...</option>
                  {columns.map(col => (
                    <option key={col} value={col} className="bg-slate-900">
                      {col}
                    </option>
                  ))}
                </select>
                <p className="text-blue-300 text-sm flex items-center gap-2">
                  <span className="w-1 h-1 bg-blue-400 rounded-full" />
                  Protected characteristic (gender, race, age)
                </p>
              </div>
            </div>

            {/* Premium Run Analysis Button */}
            <button
              onClick={onRunAnalysis}
              disabled={!targetColumn || !sensitiveAttribute}
              className="relative w-full group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity" />
              <div className={`relative px-8 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all ${
                targetColumn && sensitiveAttribute
                  ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white shadow-2xl hover:scale-[1.02]'
                  : 'bg-gray-700 text-gray-400 cursor-not-allowed'
              }`}>
                <Play className="w-6 h-6" />
                Run Bias Analysis
                <Sparkles className="w-5 h-5" />
              </div>
            </button>
          </div>

          {/* Premium Data Preview */}
          <div className="rounded-3xl bg-gradient-to-br from-slate-900/60 to-slate-800/60 border border-white/10 p-8 backdrop-blur-xl shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6">Data Preview</h2>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 p-5">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-purple-300 text-sm font-medium">Total Rows</p>
                  <Database className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-white text-3xl font-bold">{data.length.toLocaleString()}</p>
              </div>
              
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 p-5">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-blue-300 text-sm font-medium">Columns</p>
                  <Sparkles className="w-5 h-5 text-blue-400" />
                </div>
                <p className="text-white text-3xl font-bold">{columns.length}</p>
              </div>
              
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-600/20 to-emerald-600/20 border border-green-500/30 p-5">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-green-300 text-sm font-medium">Status</p>
                  <CheckCircle className="w-5 h-5 text-green-400" />
                </div>
                <p className="text-white text-3xl font-bold">Ready</p>
              </div>
            </div>

            {/* Premium Table */}
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/40">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10 bg-gradient-to-r from-purple-900/30 to-blue-900/30">
                    {columns.map(col => (
                      <th key={col} className="text-left px-6 py-4 text-white font-bold text-sm">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.slice(0, 5).map((row, idx) => (
                    <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      {columns.map(col => (
                        <td key={col} className="px-6 py-4 text-white/80 font-mono text-sm">
                          {String(row[col])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {data.length > 5 && (
              <p className="text-purple-300 text-sm mt-4 text-center">
                Showing 5 of {data.length.toLocaleString()} rows
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
