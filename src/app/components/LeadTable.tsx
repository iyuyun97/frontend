'use client';
import React from 'react';

export default function LeadTable({ data }: { data: any[] }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="table-auto border w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            {Object.keys(data[0]).map((key) => (
              <th key={key} className="border p-2">{key}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {Object.values(row).map((val, idx) => (
                <td key={idx} className="border p-2">{String(val)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
