import React from 'react';

export default function Analytics() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Analytics & Reporting</h1>
      <p className="text-gray-500 mb-6 text-sm">Deep dive into your team's performance and revenue metrics.</p>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-600 text-sm font-medium mb-4">Revenue Forecast (Q3)</h3>
          <div className="flex items-end gap-3 h-40">
            <div className="bg-blue-200 w-full h-[30%] rounded-t"></div>
            <div className="bg-blue-300 w-full h-[50%] rounded-t"></div>
            <div className="bg-blue-400 w-full h-[70%] rounded-t"></div>
            <div className="bg-blue-500 w-full h-[60%] rounded-t"></div>
            <div className="bg-blue-600 w-full h-[90%] rounded-t"></div>
            <div className="bg-blue-700 w-full h-[80%] rounded-t"></div>
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-2">
            <span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-gray-600 text-sm font-medium mb-4">Leads by Specialty</h3>
          <div className="space-y-3 mt-4">
            <div className="flex items-center gap-2"><div className="w-24 text-xs text-gray-600">Oncology</div><div className="flex-1 bg-gray-100 h-4 rounded"><div className="bg-purple-500 h-4 rounded w-[45%]"></div></div></div>
            <div className="flex items-center gap-2"><div className="w-24 text-xs text-gray-600">Cardiology</div><div className="flex-1 bg-gray-100 h-4 rounded"><div className="bg-red-500 h-4 rounded w-[30%]"></div></div></div>
          </div>
        </div>
      </div>
    </div>
  );
}