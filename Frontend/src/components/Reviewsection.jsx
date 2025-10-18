import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';

const Reviewsection = ({ isDarkMode, review, isLoading }) => {
  const reviewRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (reviewRef.current) {
      reviewRef.current.scrollTop = reviewRef.current.scrollHeight;
    }
  }, [review]);

  const copyToClipboard = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const components = {
    h1: ({ node, ...props }) => (
      <h1 className={`text-2xl font-bold mb-3 ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>🔵 <span {...props} /></h1>
    ),
    h2: ({ node, ...props }) => (
      <h2 className={`text-xl font-semibold mb-2 ${isDarkMode ? 'text-purple-400' : 'text-purple-700'}`}>🟣 <span {...props} /></h2>
    ),
    h3: ({ node, ...props }) => (
      <h3 className={`text-lg font-medium mb-1 ${isDarkMode ? 'text-green-400' : 'text-green-700'}`}>🟢 <span {...props} /></h3>
    ),
    li: ({ children }) => <li className="ml-4 list-disc">{children}</li>,
    code({ inline, children, className }) {
      const code = String(children).trim();
      const match = /language-(\w+)/.exec(className || '');

      if (inline || !className) {
        return <code className="text-sm text-pink-600 font-mono">{code}</code>;
      }

      return (
        <div className="relative my-4">
          <SyntaxHighlighter
            language={match?.[1] || ''}
            style={isDarkMode ? oneDark : oneLight}
            customStyle={{
              padding: '1rem',
              borderRadius: '0.5rem',
              fontSize: '0.875rem',
              background: isDarkMode ? '#1e1e1e' : '#f3f3f3',
            }}
          >
            {code}
          </SyntaxHighlighter>
          <button
            onClick={() => copyToClipboard(code)}
            className="absolute top-2 right-2 bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-xs"
          >
            Copy
          </button>
          {copied && (
            <div className="absolute -top-6 right-2 text-xs text-green-500 bg-white dark:bg-gray-800 px-2 py-1 rounded shadow">
              Copied!
            </div>
          )}
        </div>
      );
    },
  };

  return (
    <div className="h-full flex flex-col">
      <div className={`border-b ${isDarkMode ? 'border-gray-600' : 'border-gray-300'} pb-4 mb-4`}>
        <h2 className={`${isDarkMode ? 'text-white' : 'text-gray-800'} text-xl font-medium`}>Review</h2>
      </div>

      <div
        ref={reviewRef}
        className={`flex-1 overflow-y-auto p-4 rounded-md border shadow-inner text-sm leading-relaxed font-sans whitespace-pre-wrap ${
          isDarkMode
            ? 'bg-gray-900 text-gray-100 border-gray-700 shadow-gray-600/30'
            : 'bg-white text-gray-800 border-gray-300 shadow-black/10'
        }`}
      >
        {isLoading ? (
          <div className="flex justify-center items-center h-full">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : review ? (
          <ReactMarkdown components={components} remarkPlugins={[remarkGfm]}>
            {review}
          </ReactMarkdown>
        ) : (
          <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'} text-sm`}>
            AI review will appear here...
          </p>
        )}
      </div>
    </div>
  );
};

export default Reviewsection;
