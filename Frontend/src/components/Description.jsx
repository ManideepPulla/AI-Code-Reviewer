import React, { useState } from 'react';

const Description = ({ isDarkMode, onSubmit, isLoading }) => {
  const [selectedTab, setSelectedTab] = useState('DSA');
  const [description, setDescription] = useState('');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [constraints, setConstraints] = useState('');
  const [goalPrompt, setGoalPrompt] = useState('');

  const handleSubmit = () => {
    onSubmit({
      selectedTab,
      description,
      input,
      output,
      constraints,
      goalPrompt,
    });
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex mb-4 justify-center flex-shrink-0 ">
        <button
          onClick={() => setSelectedTab('DSA')}
          className={`px-12 py-2 rounded-l-lg font-medium cursor-pointer ${
            selectedTab === 'DSA'
              ? 'bg-gray-800 text-white'
              : 'bg-gray-700 text-gray-300'
          }`}
        >
          DSA
        </button>
        <button
          onClick={() => setSelectedTab('DEVELOPMENT')}
          className={`px-12 py-2 rounded-r-lg font-medium cursor-pointer ${
            selectedTab === 'DEVELOPMENT'
              ? 'bg-gray-800 text-white'
              : 'bg-gray-700 text-gray-300'
          }`}
        >
          DEVELOPMENT
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-1 space-y-3">
        {selectedTab === 'DSA' ? (
          <>
            <label className={`text-md ${isDarkMode ? 'text-white' : 'text-black'}`}>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={`w-full p-2 rounded-md ${
                isDarkMode ? 'bg-secondary text-black' : 'bg-gray-100 text-black'
              } resize-none`}
              rows={3}
              placeholder="Enter description"
            />

            <label className={`text-md ${isDarkMode ? 'text-white' : 'text-black'}`}>Input</label>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className={`w-full p-2 rounded-md ${
                isDarkMode ? 'bg-secondary text-black' : 'bg-gray-100 text-black'
              }`}
              placeholder="Enter input"
            />

            <label className={`text-md ${isDarkMode ? 'text-white' : 'text-black'}`}>Output</label>
            <input
              value={output}
              onChange={(e) => setOutput(e.target.value)}
              className={`w-full p-2 rounded-md ${
                isDarkMode ? 'bg-secondary text-black' : 'bg-gray-100 text-black'
              }`}
              placeholder="Enter output"
            />

            <label className={`text-md ${isDarkMode ? 'text-white' : 'text-black'}`}>Constraints</label>
            <input
              value={constraints}
              onChange={(e) => setConstraints(e.target.value)}
              className={`w-full p-2 rounded-md ${
                isDarkMode ? 'bg-secondary text-black' : 'bg-gray-100 text-black'
              }`}
              placeholder="Enter constraints"
            />
          </>
        ) : (
          <>
            <label className={`text-md ${isDarkMode ? 'text-white' : 'text-black'}`}>Goal / Prompt</label>
            <textarea
              value={goalPrompt}
              onChange={(e) => setGoalPrompt(e.target.value)}
              className={`w-full p-2 rounded-md ${
                isDarkMode ? 'bg-secondary text-black' : 'bg-gray-100 text-black'
              } resize-none`}
              rows={5}
              placeholder="Enter goal or prompt"
            />
          </>
        )}
      </div>
      <div className="mt-3 pt-2 flex-shrink-0">
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className={`w-full bg-buttons text-white py-2 rounded-lg hover:bg-[#1a1f2b] transition  cursor-pointer ${
            isLoading ? 'bg-gray-500 cursor-not-allowed' : 'bg-blue-600 hover:bg-[#1a1f2b]'
          }`}
        >
          {selectedTab === 'DSA' ? (isLoading ? 'Processing...' : 'Review') : (isLoading ? 'Processing...' : 'Generate')}
        </button>
      </div>
    </div>
  );
};

export default Description;
