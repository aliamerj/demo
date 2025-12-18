'use client'

import { useState } from "react";


export const UserForm = () => {
  const [name, setName] = useState('');

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl shadow-xl p-6 md:p-8 w-full max-w-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Enter Your Name</h2>
      <p className="text-gray-600 mb-6">We'll display it in two different styles</p>
      
      <div>
        <div className="mb-6">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            className="w-full text-gray-700 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-200"
            placeholder="John Doe"
            autoComplete="off"
          />
        </div>
        
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium py-3 px-4 rounded-lg hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Submit Name
        </button>
      </div>
      
      <div className="mt-8 pt-6 border-t border-gray-200">
        <p className="text-sm text-gray-500">
          Try different names to see how they look in both displays!
        </p>
      </div>
    </div>
  );
};
