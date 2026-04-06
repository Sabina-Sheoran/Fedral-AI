import React, { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, ZAxis, Cell } from 'recharts';
import { TrendingUp, Award, Info, Activity } from 'lucide-react';

/**
 * Professional ROCCurve - Enterprise Slate
 */
const ROCCurve = ({ rocCurve = [], auc = 0, calibration = [] }) => {
    const [activeTab, setActiveTab] = useState('roc');

    if (!rocCurve || rocCurve.length === 0) {
        return (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-slate-400">
                <TrendingUp className="mx-auto mb-4 opacity-20" size={48} />
                <p className="text-sm font-medium">Performance data unavailable</p>
            </div>
        );
    }

    const diagonalLine = [{ fpr: 0, tpr: 0 }, { fpr: 1, tpr: 1 }];
    const perfectCalibration = [
        { predictedProbability: 0, actualProbability: 0 },
        { predictedProbability: 1, actualProbability: 1 }
    ];

    const getAUCInterpretation = (aucValue) => {
        if (aucValue >= 0.9) return { text: 'Outstanding', color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200' };
        if (aucValue >= 0.8) return { text: 'Excellent', color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-200' };
        if (aucValue >= 0.7) return { text: 'Acceptable', color: 'text-slate-700', bg: 'bg-slate-50', border: 'border-slate-200' };
        return { text: 'Suboptimal', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' };
    };

    const aucInterp = getAUCInterpretation(auc || 0);

    return (
        <div className="space-y-6">
            {/* Tabs */}
            <div className="flex bg-slate-100 p-1 rounded-lg w-fit">
                <button
                    onClick={() => setActiveTab('roc')}
                    className={`px-6 py-1.5 rounded-md text-xs font-bold transition-all ${activeTab === 'roc' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                    Discrimination
                </button>
                {calibration && calibration.length > 0 && (
                    <button
                        onClick={() => setActiveTab('calibration')}
                        className={`px-6 py-1.5 rounded-md text-xs font-bold transition-all ${activeTab === 'calibration' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Calibration
                    </button>
                )}
            </div>

            <AnimatePresence mode="wait">
                {activeTab === 'roc' ? (
                    <motion.div key="roc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                        {/* Compact AUC Card */}
                        <div className={`rounded-xl p-6 border ${aucInterp.border} ${aucInterp.bg} flex items-center justify-between`}>
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-lg bg-white flex items-center justify-center border ${aucInterp.border} ${aucInterp.color}`}>
                                    <Award size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-0.5">Area Under Curve (AUC)</p>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-3xl font-black text-slate-900">{(auc || 0).toFixed(3)}</span>
                                        <span className={`text-xs font-bold ${aucInterp.color} uppercase tracking-wider`}>{aucInterp.text}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="hidden md:block w-32 h-2 bg-white/50 rounded-full border border-slate-200 overflow-hidden">
                                <motion.div initial={{ width: 0 }} animate={{ width: `${(auc || 0) * 100}%` }} className="h-full bg-blue-600" />
                            </div>
                        </div>

                        {/* Chart */}
                        <div className="h-[350px] w-full bg-white border border-slate-200 rounded-xl p-6">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                                    <XAxis
                                        dataKey="fpr"
                                        type="number"
                                        domain={[0, 1]}
                                        ticks={[0, 0.5, 1]}
                                        tick={{ fontSize: 10, fill: '#94a3b8' }}
                                        axisLine={false}
                                        tickLine={false}
                                        label={{ value: 'FPR', position: 'insideBottom', offset: -10, style: { fontSize: 10, fill: '#64748b', fontWeight: 700 } }}
                                    />
                                    <YAxis
                                        dataKey="tpr"
                                        type="number"
                                        domain={[0, 1]}
                                        ticks={[0, 0.5, 1]}
                                        tick={{ fontSize: 10, fill: '#94a3b8' }}
                                        axisLine={false}
                                        tickLine={false}
                                        label={{ value: 'Sensitivity', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#64748b', fontWeight: 700 } }}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px', fontWeight: 600 }}
                                        formatter={(value) => [(value || 0).toFixed(3), 'Value']}
                                    />
                                    <Line data={diagonalLine} type="linear" dataKey="tpr" stroke="#e2e8f0" strokeDasharray="5 5" dot={false} activeDot={false} />
                                    <Line
                                        data={rocCurve}
                                        type="monotone"
                                        dataKey="tpr"
                                        stroke="#3b82f6"
                                        strokeWidth={4}
                                        dot={false}
                                        activeDot={{ r: 6, fill: '#2563eb' }}
                                        animationDuration={1500}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div key="calibration" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-[350px] w-full bg-white border border-slate-200 rounded-xl p-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                                <XAxis
                                    dataKey="predictedProbability"
                                    type="number"
                                    domain={[0, 1]}
                                    tick={{ fontSize: 10, fill: '#94a3b8' }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    dataKey="actualProbability"
                                    type="number"
                                    domain={[0, 1]}
                                    tick={{ fontSize: 10, fill: '#94a3b8' }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                                <Scatter data={calibration} fill="#3b82f6" />
                            </ScatterChart>
                        </ResponsiveContainer>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default memo(ROCCurve);
