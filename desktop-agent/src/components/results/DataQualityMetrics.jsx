import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, XCircle, TrendingUp, BarChart3, Database } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

/**
 * Data Quality Metrics Component - Glassmorphic Version
 * Shows completeness, outliers, and distribution statistics
 */
const DataQualityMetrics = ({ dataQuality }) => {
    if (!dataQuality || !dataQuality.features) {
        return (
            <div className="glass-card rounded-2xl p-12 text-center border border-white/10">
                <Database className="mx-auto text-white/20 mb-4" size={48} />
                <p className="text-white/60 text-lg">No data quality metrics available</p>
            </div>
        );
    }

    const { features = {}, overallQuality = 0, totalRecords = 0 } = dataQuality;

    const getQualityColor = (completeness) => {
        if (completeness >= 95) return { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30', bar: '#10b981' };
        if (completeness >= 85) return { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30', bar: '#3b82f6' };
        if (completeness >= 70) return { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30', bar: '#f59e0b' };
        return { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30', bar: '#ef4444' };
    };

    const overallColors = getQualityColor(overallQuality);

    // Prepare data for completeness chart
    const completenessData = Object.entries(features).map(([feature, metrics]) => ({
        feature: feature.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        completeness: metrics.completeness || 0,
        missing: metrics.missing || 0
    }));

    return (
        <div className="space-y-8">
            {/* Overall Quality Score */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`glass-card rounded-3xl p-8 border-2 ${overallColors.border} bg-gradient-to-br from-white/5 to-transparent shadow-2xl`}
            >
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${overallColors.bg}`}>
                                <CheckCircle2 className={overallColors.text} size={24} />
                            </div>
                            <h3 className="font-black text-sm uppercase tracking-widest text-white/60">Overall Data Quality</h3>
                        </div>
                        <div className="flex items-baseline gap-2">
                            <span className="text-6xl md:text-7xl font-black text-white leading-none">{Number(overallQuality || 0).toFixed(1)}</span>
                            <span className="text-2xl font-black text-white/40">%</span>
                        </div>
                        <p className="text-lg text-white/60 mt-4 font-medium italic">Average completeness score across all clinical parameters</p>
                    </div>
                    <div className="text-left md:text-right bg-white/5 p-6 rounded-2xl border border-white/10 min-w-[200px]">
                        <p className="text-sm font-black text-white/40 uppercase tracking-widest mb-2">Total Records</p>
                        <p className="text-4xl md:text-5xl font-black text-white">{(totalRecords || 0).toLocaleString()}</p>
                    </div>
                </div>
            </motion.div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {/* Completeness Chart */}
                <div className="lg:col-span-3 glass-card rounded-3xl p-8 border border-white/10">
                    <h3 className="text-2xl font-black text-white mb-8 flex items-center gap-3">
                        <BarChart3 className="text-primary-400" size={24} />
                        Feature Completeness
                    </h3>
                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={completenessData} layout="vertical" margin={{ left: 140, right: 40, top: 20, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis
                                    type="number"
                                    domain={[0, 100]}
                                    tick={{ fontSize: 12, fill: 'rgba(255,255,255,0.4)', fontWeight: 600 }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    dataKey="feature"
                                    type="category"
                                    tick={{ fontSize: 13, fill: 'rgba(255,255,255,0.9)', fontWeight: 800 }}
                                    axisLine={false}
                                    tickLine={false}
                                    width={130}
                                />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    contentStyle={{
                                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                        borderRadius: '16px',
                                        border: '1px solid rgba(255,255,255,0.2)',
                                        backdropFilter: 'blur(10px)',
                                        padding: '12px'
                                    }}
                                    itemStyle={{ color: '#fff', fontWeight: 800 }}
                                    labelStyle={{ color: 'rgba(255,255,255,0.6)', marginBottom: '4px' }}
                                    formatter={(value, name, props) => [
                                        `${Number(value || 0).toFixed(1)}% (${props.payload.missing || 0} missing)`,
                                        'Completeness'
                                    ]}
                                />
                                <Bar dataKey="completeness" radius={[0, 8, 8, 0]} barSize={24}>
                                    {completenessData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={getQualityColor(entry.completeness).bar} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recommendations & Quality Summary */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Quality Badges */}
                    <div className="grid grid-cols-1 gap-4">
                        <div className="glass-card rounded-2xl p-6 border border-white/10 hover:bg-white/5 transition-colors">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                                    <CheckCircle2 className="text-emerald-400" size={20} />
                                </div>
                                <h4 className="font-black text-xs uppercase tracking-widest text-white/40">High Quality</h4>
                            </div>
                            <p className="text-4xl font-black text-white">
                                {Object.values(features).filter(m => (m.completeness || 0) >= 95).length}
                            </p>
                            <p className="text-sm text-white/40 font-bold mt-1">Features with ≥95% data completeness</p>
                        </div>

                        <div className="glass-card rounded-2xl p-6 border border-white/10 hover:bg-white/5 transition-colors">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                                    <AlertTriangle className="text-amber-400" size={20} />
                                </div>
                                <h4 className="font-black text-xs uppercase tracking-widest text-white/40">Outliers Identified</h4>
                            </div>
                            <p className="text-4xl font-black text-white">
                                {Object.values(features).reduce((sum, m) => sum + (m.outlierCount || 0), 0)}
                            </p>
                            <p className="text-sm text-white/40 font-bold mt-1">Total clinical outliers requiring review</p>
                        </div>
                    </div>

                    {/* AI Recommendations */}
                    <div className="glass-card rounded-3xl p-8 border border-primary-500/30 bg-gradient-to-br from-primary-500/10 to-transparent">
                        <h4 className="font-black text-xl text-white mb-6 flex items-center gap-3">
                            <TrendingUp className="text-primary-400" size={24} />
                            Data Integrity Insights
                        </h4>
                        <ul className="space-y-4">
                            {Object.entries(features).filter(([_, m]) => (m.completeness || 0) < 90).length > 0 && (
                                <li className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <div className="w-2 h-2 rounded-full bg-red-400" />
                                    </div>
                                    <p className="text-white/80 leading-relaxed font-medium">
                                        <span className="text-white font-black">Missing data detected:</span> {Object.entries(features).filter(([_, m]) => (m.completeness || 0) < 90).map(([f]) => f.replace(/_/g, ' ')).join(', ')} require significant data quality intervention.
                                    </p>
                                </li>
                            )}
                            <li className="flex items-start gap-3">
                                <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                                </div>
                                <p className="text-white/80 leading-relaxed font-medium">
                                    <span className="text-white font-black">Validation Score:</span> Your current pipeline maintains a <span className="text-emerald-400 font-black">{Number(overallQuality || 0).toFixed(1)}%</span> reliability index.
                                </p>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <div className="w-2 h-2 rounded-full bg-blue-400" />
                                </div>
                                <p className="text-white/80 leading-relaxed font-medium">
                                    <span className="text-white font-black">Optimization:</span> Standardize collection protocols for biomarkers to reduce statistical noise.
                                </p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Detailed Stats Table */}
            <div className="glass-card rounded-3xl border border-white/10 overflow-hidden">
                <div className="bg-white/5 border-b border-white/10 px-8 py-6">
                    <h3 className="text-2xl font-black text-white">Feature Performance Analysis</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-white/5 border-b border-white/10">
                            <tr>
                                <th className="text-left px-8 py-6 font-black text-sm text-white/40 uppercase tracking-widest">Parameter</th>
                                <th className="text-right px-6 py-4 font-black text-sm text-white/40 uppercase tracking-widest">Completeness</th>
                                <th className="text-right px-6 py-4 font-black text-sm text-white/40 uppercase tracking-widest">Missing</th>
                                <th className="text-right px-6 py-4 font-black text-sm text-white/40 uppercase tracking-widest">Mean Value</th>
                                <th className="text-right px-6 py-4 font-black text-sm text-white/40 uppercase tracking-widest">Std Dev</th>
                                <th className="text-center px-8 py-6 font-black text-sm text-white/40 uppercase tracking-widest">Alerts</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {Object.entries(features).map(([feature, metrics], idx) => {
                                const colors = getQualityColor(metrics?.completeness || 0);
                                return (
                                    <motion.tr
                                        key={feature || idx}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.2, delay: Math.min(idx * 0.02, 0.2) }}
                                        className="hover:bg-white/5 transition-colors group"
                                    >
                                        <td className="px-8 py-6">
                                            <p className="font-black text-lg text-white group-hover:text-primary-400 transition-colors capitalize">
                                                {(feature || 'Unknown').replace(/_/g, ' ')}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <span className={`px-4 py-1.5 rounded-xl text-xs font-black ${colors.bg} ${colors.text} border ${colors.border}`}>
                                                {Number(metrics?.completeness || 0).toFixed(1)}%
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right text-white/60 font-bold">{metrics?.missing || 0}</td>
                                        <td className="px-6 py-4 text-right">
                                            <span className="font-mono text-white font-bold">{Number(metrics?.mean || 0).toFixed(2)}</span>
                                        </td>
                                        <td className="px-6 py-4 text-right font-mono text-white/60 font-medium">
                                            ±{Number(metrics?.std || 0).toFixed(2)}
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            {(metrics?.outlierCount || 0) > 0 ? (
                                                <span className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 text-amber-400 rounded-lg text-[10px] font-black uppercase tracking-widest">
                                                    <AlertTriangle size={12} />
                                                    {metrics?.outlierCount} Outliers
                                                </span>
                                            ) : (
                                                <span className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto">
                                                    <CheckCircle2 size={16} className="text-emerald-400" />
                                                </span>
                                            )}
                                        </td>
                                    </motion.tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DataQualityMetrics;
