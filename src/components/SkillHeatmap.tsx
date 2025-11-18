import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Skill } from '../types/resume';

interface SkillHeatmapProps {
  skills: Skill[];
}

const getColorForLevel = (level: number): string => {
  if (level >= 8) return '#10b981'; // Green
  if (level >= 6) return '#3b82f6'; // Blue
  if (level >= 4) return '#f59e0b'; // Orange
  return '#ef4444'; // Red
};

export const SkillHeatmap: React.FC<SkillHeatmapProps> = ({ skills }) => {
  const sortedSkills = [...skills].sort((a, b) => b.level - a.level);

  const data = sortedSkills.map(skill => ({
    name: skill.name,
    level: skill.level,
    category: skill.category,
  }));

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Skill Proficiency Heatmap</h2>

      <ResponsiveContainer width="100%" height={Math.max(300, skills.length * 30)}>
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 100, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" domain={[0, 10]} />
          <YAxis dataKey="name" type="category" width={90} />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="bg-white p-3 border border-gray-200 rounded shadow-lg">
                    <p className="font-semibold">{data.name}</p>
                    <p className="text-sm text-gray-600">Level: {data.level}/10</p>
                    <p className="text-sm text-gray-600">Category: {data.category}</p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="level" radius={[0, 8, 8, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getColorForLevel(entry.level)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 flex gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: '#10b981' }}></div>
          <span>Expert (8-10)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: '#3b82f6' }}></div>
          <span>Advanced (6-7)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: '#f59e0b' }}></div>
          <span>Intermediate (4-5)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: '#ef4444' }}></div>
          <span>Beginner (1-3)</span>
        </div>
      </div>
    </div>
  );
};
