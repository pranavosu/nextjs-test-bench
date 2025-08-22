'use client';

import { generateClient } from 'aws-amplify/api';
import { useState } from 'react';

const client = generateClient();

export default function TestFunction() {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const callFunction = async () => {
    setLoading(true);
    try {
      const response = await client.queries.sayHello();
      setResult(JSON.stringify(response, null, 2));
    } catch (error) {
      setResult(`Error: ${error}`);
    }
    setLoading(false);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Test Amplify Function</h1>
      <button 
        onClick={callFunction}
        disabled={loading}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
      >
        {loading ? 'Calling...' : 'Call Function'}
      </button>
      {result && (
        <pre className="mt-4 p-4 bg-gray-100 rounded overflow-auto">
          {result}
        </pre>
      )}
    </div>
  );
}
