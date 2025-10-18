// 
import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const Codesection = ({ isDarkMode, code, onCodeChange }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden p-1">
    <div className="h-full flex flex-col">

      <div className={`border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-300'} pb-4 mb-4 flex justify-between items-center flex-shrink-0`}>
        <h2 className={`${isDarkMode ? 'text-white' : 'text-white-800'} text-xl font-medium`}>
          Code Editor
        </h2>
        <button
          onClick={copyToClipboard}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
            isDarkMode
              ? 'bg-gray-800 hover:bg-gray-700 text-white border border-gray-600'
              : 'bg-gray-200 hover:bg-gray-300 text-gray-700 border border-gray-300'
          } ${copied ? 'scale-95' : 'hover:scale-105'}`}
          title="Copy code to clipboard"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className="flex-1 relative">
        <textarea
          value={code}
          onChange={(e) => onCodeChange(e.target.value)}
          className={`w-full h-full resize-none font-mono text-sm p-4 rounded-lg border transition-colors ${
            isDarkMode
              ? 'bg-gray-900 text-green-400 border-gray-700 focus:border-blue-500 placeholder-green-400'
              : 'bg-white text-gray-900 border-gray-300 focus:border-blue-400 placeholder-gray-400'
          } focus:outline-none focus:ring-2 ${
            isDarkMode ? 'focus:ring-blue-500/20' : 'focus:ring-blue-400/20'
          }`}
          placeholder="// Write your code here..."
          spellCheck="false"
        />
        {code && (
          <div className={`absolute top-2 right-2 px-2 py-1 rounded text-xs ${
            isDarkMode ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'
          }`}>
            {code.split('\n').length} lines
          </div>
        )}
      </div>
    </div>
    </div>
  );
};

export default Codesection;