import React, { useState } from 'react'
import Description from './Description'
import Codesection from './Codesection'
import Reviewsection from './Reviewsection'

const Herosection = ({isDarkMode}) => {
  const [review, setReview] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [code, setCode] = useState('');
  const handleReviewSubmit = async (data) => {
  setIsLoading(true);
  setReview(''); // Clear previous review
  
  try {
    const API_URL = process.env.NODE_ENV === 'development' 
      ? 'http://localhost:5000/ai/get-review' 
      : '/ai/get-review'; // For production

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: data.selectedTab,
        code: code,
        description: data.description,
        input: data.input,
        expectedOutput: data.output,
        constraints: data.constraints,
        goal: data.goalPrompt
      })
    });

    // Handle non-2xx responses
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `Request failed with status ${response.status}`);
    }

    const result = await response.json();
    setReview(result.review);
    
  } catch (error) {
    console.error('API Error:', error);
    setReview(`Error: ${error.message || 'Failed to connect to server'}`);
  } finally {
    setIsLoading(false);
  }
};
  return (
    // <section className="flex flex-col sm:flex-row gap-6 h-full overflow-none">
    //   <article className={`${isDarkMode ? 'bg-primary hover:shadow-xl/50 shadow-gray-400' : 'bg-blue-500 hover:shadow-xl/35 shadow-black' } rounded-2xl p-4 h-full sm:w-1/3`}>
    //     <Description isDarkMode={isDarkMode} 
    //       onSubmit={handleReviewSubmit}
    //       isLoading={isLoading}/>
    //   </article>
    //   <article className={`sm:w-1/3 rounded-2xl p-4 h-full  ${isDarkMode ? 'bg-code-bg hover:shadow-xl/35 shadow-gray-400': 'bg-gray-700 hover:shadow-xl/35 shadow-black'}`}>
    //     <Codesection isDarkMode={isDarkMode} 
    //       code={code}
    //       onCodeChange={setCode}/>
    //   </article>
    //   <article className={` ${isDarkMode ? 'bg-primary hover:shadow-xl/50 shadow-gray-400' : 'bg-blue-500 hover:shadow-xl/35 shadow-black' } rounded-2xl p-4 h-full sm:w-1/3`}>
    //     <Reviewsection isDarkMode={isDarkMode} 
    //       review={review}
    //       isLoading={isLoading}/>
    //   </article>
    // </section>
  <section className="flex flex-col sm:flex-row gap-4 h-full overflow-hidden p-4">
  <article className={`${isDarkMode ? 'bg-primary hover:shadow-xl/50 shadow-gray-400' : 'bg-blue-500 hover:shadow-xl/35 shadow-black'} rounded-2xl p-4 h-full sm:w-1/3 overflow-hidden`}>
    <Description isDarkMode={isDarkMode} onSubmit={handleReviewSubmit} isLoading={isLoading} />
  </article>

  <article className={`sm:w-1/3 rounded-2xl p-4 h-full ${isDarkMode ? 'bg-code-bg hover:shadow-xl/35 shadow-gray-400' : 'bg-gray-700 hover:shadow-xl/35 shadow-black'} overflow-hidden`}>
    <Codesection isDarkMode={isDarkMode} code={code} onCodeChange={setCode} />
  </article>

  <article className={`${isDarkMode ? 'bg-primary hover:shadow-xl/50 shadow-gray-400' : 'bg-blue-500 hover:shadow-xl/35 shadow-black'} rounded-2xl p-4 h-full sm:w-1/3 overflow-hidden`}>
    <Reviewsection isDarkMode={isDarkMode} review={review} isLoading={isLoading} />
  </article>
</section>

  )
}

export default Herosection