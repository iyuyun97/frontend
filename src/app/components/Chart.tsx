'use client';
import React from 'react';
import {
  PieChart, Pie, Cell, Tooltip, Legend,
} from 'recharts';

const COLORS = ['#0088FE', '#FFBB28', '#FF8042'];

export default function PriorityChart({ data }: { data: any[] }) {
  const counts = data.reduce((acc: any, curr: any) => {
    const key = curr.priority || 'Unknown';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(counts).map(([key, value]) => ({
    name: key,
    value,
  }));

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold mb-2">Lead Priority Distribution</h2>
      <PieChart width={400} height={300}>
        <Pie
          data={chartData}
          cx={200}
          cy={150}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
          label
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}
