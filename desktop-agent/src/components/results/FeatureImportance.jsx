import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, Info, BarChart3, Binary } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

/**
 * Feature Importance Visualization - Glassmorphic Version
 * Shows which clinical features contribute most to predictions
 */
const FeatureImportance = ({ featureImportance = [] }) => {
    if (!featureImportance || featureImportance.length === 0) {
        return (
            <div className="glass-card rounded-2xl p-12 text-center border border-white/10 text-white/40">
                <BarChart3 className="mx-auto mb-4 opacity-20" size={48} />
                <p className="text-lg font-medium tracking-tight">Feature Importance data unavailable</p>
            </div>
        );
    }

    const getDirectionIcon = (direction) => {
        if (direction === 'positive') return <TrendingUp size={16} className="text-red-400" />;
        if (direction === 'negative') return <TrendingDown size={16} className="text-emerald-400" />;
        return <Minus size={16} className="text-white/40" />;
    };

    const getDirectionColor = (direction) => {
        return direction === 'positive' ? '#f87171' : '#34d399';
    };

    const getInterpretation = (feature, direction) => {
        const f = feature.toLowerCase();
        const interpretations = {
            age: direction === 'positive' ? 'Advanced age correlates with elevated risk index' : 'Younger demographic shows protective baseline',
            biomarker1: direction === 'positive' ? 'High concentration indicates acute diagnostic risk' : 'Elevated levels correlate with favorable outcomes',
            biomarker2: direction === 'positive' ? 'Primary indicator for localized physiological stress' : 'Inverse relationship with severe clinical events',
            biomarker3: direction === 'positive' ? 'Direct correlation with adverse clinical trajectory' : 'Higher presence suggests improved physiological recovery',
            comorbidity_score: direction === 'positive' ? 'Multi-system failure risk increases with score' : 'Lower comorbidity baseline is highly favorable'
        };
        return interpretations[f] || 'Clinical significance varies by individualized context';
    };

    return (
        <div className="space-y-8">
            {/* Main Distribution Chart */}
            <div className="glass-card rounded-[2.5rem] p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden bg-white/5">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 blur-[100px] pointer-events-none" />
                <h3 className="text-2xl font-black text-white mb-10 tracking-tight uppercase flex items-center gap-3">
                    <Binary size={24} className="text-primary-400" />
                    Weight Distribution Index
                </h3>

                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={featureImportance}
                            layout="vertical"
                            margin={{ left: 140, right: 40, top: 0, bottom: 20 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.05)" />
                            <XAxis
                                type="number"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.4)', fontWeight: 800 }}
                                label={{ value: 'Influence Magnitude (%)', position: 'insideBottom', offset: -10, style: { fontSize: 10, fill: 'rgba(255,255,255,0.3)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '2px' } }}
                            />
                            <YAxis
                                dataKey="feature"
                                type="category"
                                tickLine={false}
                                axisLine={false}
                                tick={({ x, y, payload }) => (
                                    <text
                                        x={x - 10}
                                        y={y}
                                        fill="white"
                                        textAnchor="end"
                                        fontSize={12}
                                        fontWeight={900}
                                        className="capitalize tracking-tight"
                                    >
                                        {payload.value.replace('_', ' ')}
                                    </text>
                                )}
                                width={130}
                            />
                            <Tooltip
                                cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                                contentStyle={{
                                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                                    borderRadius: '16px',
                                    border: '1px solid rgba(255,255,255,0.2)',
                                    backdropFilter: 'blur(10px)',
                                    padding: '16px',
                                    boxShadow: '0 20px 40px -10px rgba(0,0,0,0.5)'
                                }}
                                itemStyle={{ fontWeight: 800, color: '#fff' }}
                                formatter={(value) => [`${(value || 0).toFixed(2)}%`, 'Contribution']}
                                labelStyle={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', marginBottom: '8px' }}
                            />
                            <Bar
                                dataKey="importancePercent"
                                radius={[0, 10, 10, 0]}
                                barSize={32}
                            >
                                {featureImportance.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={getDirectionColor(entry.direction)} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Feature Impact Analysis List */}
            <div className="glass-card rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl">
                <div className="bg-white/5 border-b border-white/10 px-8 py-6">
                    <h4 className="text-xl font-black text-white uppercase tracking-widest">Clinical Variable Impact</h4>
                </div>
                <div className="divide-y divide-white/5">
                    {featureImportance.map((item, idx) => (
                        <motion.div
                            key={item?.feature || idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="p-8 hover:bg-white/5 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-8 group"
                        >
                            <div className="flex items-center gap-6 min-w-[200px]">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xs border ${item?.direction === 'positive' ? 'text-red-400 border-red-500/20 bg-red-500/5' : 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5'}`}>
                                    {item?.direction === 'positive' ? 'POS' : 'NEG'}
                                </div>
                                <div>
                                    <p className="font-black text-xl text-white capitalize group-hover:text-primary-400 transition-colors">
                                        {(item?.feature || 'Unknown').replace('_', ' ')}
                                    </p>
                                    <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mt-1">
                                        Weight: {(item?.weight || 0).toFixed(4)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex-1 max-w-xl">
                                <p className="text-white/60 font-medium leading-relaxed italic">
                                    "{getInterpretation(item?.feature || '', item?.direction || '')}"
                                </p>
                            </div>

                            <div className="flex items-center gap-6 min-w-[150px] justify-end">
                                <div className="text-right">
                                    <p className="text-2xl font-black text-white tabular-nums">{(item?.importancePercent || 0).toFixed(1)}%</p>
                                    <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden mt-2">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${item?.importancePercent || 0}%` }}
                                            className="h-full rounded-full"
                                            style={{ backgroundColor: getDirectionColor(item?.direction) }}
                                        />
                                    </div>
                                </div>
                                <div className={`p-2 rounded-xl bg-white/5 border border-white/10 ${item?.direction === 'positive' ? 'text-red-400' : 'text-emerald-400'}`}>
                                    {getDirectionIcon(item?.direction)}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Model Insight Summary */}
            <div className="glass-card rounded-[2.5rem] p-8 md:p-10 border border-primary-500/30 bg-gradient-to-br from-indigo-500/10 to-transparent">
                <div className="flex items-center gap-6 mb-8 text-white">
                    <div className="w-14 h-14 bg-primary-500 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                        <TrendingUp size={28} />
                    </div>
                    <div>
                        <h4 className="text-2xl font-black tracking-tighter uppercase leading-none">Global Predictor Insights</h4>
                        <p className="text-white/40 font-bold text-xs tracking-widest uppercase mt-2">Algorithmic Decision Rationalization</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="space-y-3">
                        <p className="text-xs font-black text-white/30 uppercase tracking-widest">Primary Variant</p>
                        <p className="text-lg font-black text-white leading-tight">
                            <span className="text-primary-400 capitalize">{featureImportance[0]?.feature.replace('_', ' ')}</span> dominates the risk projection with a <span className="text-primary-400">{featureImportance[0]?.importancePercent.toFixed(1)}%</span> influence score.
                        </p>
                    </div>
                    <div className="space-y-3">
                        <p className="text-xs font-black text-white/30 uppercase tracking-widest">Aggregate Density</p>
                        <p className="text-lg font-black text-white leading-tight">
                            The collective impact of Top 3 clinical features accounts for <span className="text-indigo-400">{featureImportance.slice(0, 3).reduce((sum, f) => sum + (f.importancePercent || 0), 0).toFixed(1)}%</span> of total predictive variance.
                        </p>
                    </div>
                    <div className="space-y-3">
                        <p className="text-xs font-black text-white/30 uppercase tracking-widest">Strategic Focus</p>
                        <p className="text-lg font-black text-white/60 leading-tight italic">
                            Prioritize intervention protocols on factors with positive high-importance coefficients to minimize adverse outcomes.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeatureImportance;
