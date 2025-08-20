import { useState } from 'react';
import { FaDownload, FaSpinner, FaCode, FaFileExport } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { convertToPptx } from '../services/pptxService';

function ExportControls({ slides }) {
  const [isExporting, setIsExporting] = useState(false);
  const [showJson, setShowJson] = useState(false);

  const handleExport = async () => {
    if (slides.length === 0) {
      toast.error('No slides to export');
      return;
    }

    setIsExporting(true);
    try {
      const result = await convertToPptx(slides);
      
      // Convert base64 to blob
      const byteCharacters = atob(result.data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { 
        type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' 
      });
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = result.filename || 'presentation.pptx';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast.success('PPTX exported successfully!');
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export PPTX: ' + error.message);
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportJson = () => {
    const json = JSON.stringify(slides, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'slides.json';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
    toast.success('JSON exported successfully!');
  };

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold gradient-text flex items-center gap-2">
          <FaFileExport className="text-primary-400" />
          Export Options
        </h2>
        <span className="text-sm px-3 py-1 bg-primary-500/20 rounded-full text-primary-300 font-medium">
          {slides.length} slide{slides.length !== 1 ? 's' : ''} ready
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={handleExport}
          disabled={isExporting || slides.length === 0}
          className="btn btn-success flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          {isExporting ? (
            <>
              <FaSpinner className="animate-spin" />
              <span>Exporting...</span>
            </>
          ) : (
            <>
              <FaFileExport />
              <span>Export to PPTX</span>
            </>
          )}
        </button>
        
        <button
          onClick={handleExportJson}
          disabled={slides.length === 0}
          className="btn btn-secondary flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          <FaDownload />
          <span>Export as JSON</span>
        </button>
      </div>
      
      <div className="mt-6">
        <button
          onClick={() => setShowJson(!showJson)}
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
        >
          <FaCode className="text-primary-400" />
          <span>{showJson ? 'Hide' : 'Show'} JSON Data</span>
        </button>
        
        {showJson && (
          <div className="mt-4">
            <pre className="bg-dark-900/50 border border-dark-600 p-4 rounded-xl overflow-x-auto text-xs text-gray-300">
              {JSON.stringify(slides, null, 2)}
            </pre>
          </div>
        )}
      </div>
      
      <div className="mt-6 p-4 bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-xl border border-primary-500/30">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-primary-500/20 rounded-lg">
            <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-300 font-medium mb-1">Professional Export</p>
            <p className="text-xs text-gray-400">
              The exported PPTX file will be fully editable in PowerPoint, 
              with all text, bullets, and images preserved as native PowerPoint elements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExportControls;