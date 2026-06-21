import React from 'react';
import { FileText, CheckCircle, AlertTriangle, Scale } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const dataPie = [
  { name: 'Compliant', value: 75, color: '#22c55e' },
  { name: 'Under Review', value: 15, color: '#eab308' },
  { name: 'High Risk', value: 10, color: '#ef4444' },
];

const dataBar = [
  { name: 'Mon', contracts: 4 },
  { name: 'Tue', contracts: 7 },
  { name: 'Wed', contracts: 5 },
  { name: 'Thu', contracts: 12 },
  { name: 'Fri', contracts: 8 },
];

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Contracts',
      value: '1,248',
      icon: FileText,
      color: 'text-blue-400',
      bg: 'bg-blue-400/10',
      glow: 'hover:shadow-[0_0_15px_rgba(96,165,250,0.3)]',
    },
    {
      title: 'Pending Reviews',
      value: '24',
      icon: CheckCircle,
      color: 'text-yellow-400',
      bg: 'bg-yellow-400/10',
      glow: 'hover:shadow-[0_0_15px_rgba(250,204,21,0.3)]',
    },
    {
      title: 'Compliance Score',
      value: '94%',
      icon: Scale,
      color: 'text-green-400',
      bg: 'bg-green-400/10',
      glow: 'hover:shadow-[0_0_15px_rgba(74,222,128,0.3)]',
    },
    {
      title: 'High Risk Items',
      value: '3',
      icon: AlertTriangle,
      color: 'text-red-400',
      bg: 'bg-red-400/10',
      glow: 'hover:shadow-[0_0_15px_rgba(248,113,113,0.3)]',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 h-full overflow-y-auto custom-scrollbar"
    >
      <h1 className="text-3xl font-heading text-gold mb-8">
        Dashboard Overview
      </h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className={`glass-card p-6 cursor-pointer transition-all duration-300 ${stat.glow}`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </div>

            <h3 className="text-3xl font-heading text-ivory mb-1">
              {stat.value}
            </h3>

            <p className="text-sm text-gray-400">{stat.title}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar Chart */}
        <div className="glass-panel p-6 rounded-2xl col-span-2">
          <h3 className="font-heading text-xl text-ivory mb-6">
            Contract Activity (This Week)
          </h3>

          <div className="h-64 bg-black/20 rounded-xl p-4 border border-white/5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={dataBar}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C9A66B" />
                    <stop offset="100%" stopColor="#8c7042" />
                  </linearGradient>
                </defs>

                <XAxis
                  dataKey="name"
                  stroke="#666"
                  tick={{ fill: '#999', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  stroke="#666"
                  tick={{ fill: '#999', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  cursor={{ fill: 'rgba(201,166,107,0.1)' }}
                  contentStyle={{
                    backgroundColor: '#121212',
                    border: '1px solid #C9A66B',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />

                <Bar
                  dataKey="contracts"
                  fill="url(#goldGradient)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="font-heading text-xl text-ivory mb-6">
            Risk Distribution
          </h3>

          <div className="h-64 flex items-center justify-center relative bg-black/20 rounded-xl border border-white/5">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataPie}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {dataPie.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    backgroundColor: '#121212',
                    border: '1px solid #333',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute text-center bg-[#121212] rounded-full w-[100px] h-[100px] flex flex-col items-center justify-center shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]">
              <span className="text-2xl font-heading text-ivory font-bold">
                1,248
              </span>

              <span className="text-xs text-gray-400">Total</span>
            </div>
          </div>

          <div className="flex justify-center gap-4 mt-4 text-xs font-medium">
            {dataPie.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5 text-ivory">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: d.color }}
                ></div>

                {d.name} ({d.value}%)
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;