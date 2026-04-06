import React from 'react';
import { X, TrendingUp, TrendingDown, Activity, AlertCircle, Shield, User, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

/**
 * Patient Detail Modal - Glassmorphic Version
 * Shows comprehensive insights for individual patients with premium visuals
 */
const PatientDetailModal = ({ patient, onClose }) => {
    if (!patient) return null;

    const riskColors = {
        high: {
            bg: 'bg-rose-50',
            text: 'text-rose-600',
            border: 'border-rose-200',
            bar: '#e11d48',
            accent: 'from-rose-500 to-rose-600'
        },
        medium: {
            bg: 'bg-amber-50',
            text: 'text-amber-600',
            border: 'border-amber-200',
            bar: '#d97706',
            accent: 'from-amber-500 to-amber-600'
        },
        low: {
            bg: 'bg-emerald-50',
            text: 'text-emerald-600',
            border: 'border-emerald-200',
            bar: '#059669',
            accent: 'from-emerald-500 to-emerald-600'
        }
    };

    const colors = riskColors[patient.riskCategory] || riskColors.low;

    // Feature contribution data for chart
    const contributionData = Object.entries(patient.contributions || {}).map(([feature, value]) => ({
        feature: feature.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
        value: Math.abs(value),
        impact: value > 0 ? 'Increases Risk' : 'Decreases Risk',
        direction: value > 0 ? 1 : -1
    })).sort((a, b) => b.value - a.value);

    // Recommendations based on risk factors
    const getRecommendations = () => {
        const recs = [];
        if (patient.riskCategory === 'high') {
            recs.push({ title: 'Immediate Clinical Review', desc: 'Patient requires prioritized assessment by the attending physician within 60 minutes.' });
            recs.push({ title: 'Critical Monitoring', desc: 'Deploy continuous telemetry and consider transition to higher acuity care unit.' });
            if (patient.biomarker1 > 80) recs.push({ title: 'Biomarker Anomaly', desc: 'Significantly elevated Biomarker 1 levels detected; initiate targeted diagnostic protocol.' });
        } else if (patient.riskCategory === 'medium') {
            recs.push({ title: 'Vigilant Surveillance', desc: 'Schedule comprehensive clinical re-evaluation within the next 24-hour cycle.' });
            recs.push({ title: 'Trend Management', desc: 'Monitor longitudinal biomarker shifts and adjust medication regimen accordingly.' });
        } else {
            recs.push({ title: 'Standard Maintenance', desc: 'Continue currently established clinical care plan and routine monitoring.' });
            recs.push({ title: 'Wellness Protocol', desc: 'Baseline physiological indicators remain within anticipated thresholds.' });
        }
        return recs;
    };

    const recommendations = getRecommendations();

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 md:p-8"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, y: 40, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    exit={{ scale: 0.95, y: 20, opacity: 0 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    onClick={(e) => e.stopPropagation()}
                    className="glass-card rounded-[2.5rem] shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden border border-slate-200 flex flex-col relative"
                >
                    {/* Design Decorations */}
                    <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${colors.accent} opacity-[0.03] blur-[100px] pointer-events-none`} />

                    {/* Header */}
                    <div className="p-8 md:p-10 border-b border-slate-100 relative z-10 bg-white/50 backdrop-blur-sm">
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                            <div className="flex items-center gap-6">
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colors.accent} flex items-center justify-center text-white shadow-lg`}>
                                    <User size={32} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-1">Patient Identifier</p>
                                    <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase tabular-nums">
                                        {patient.patientId || 'UNKNOWN_RECORD'}
                                    </h2>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="text-right py-2 px-6 bg-[#fafafa] border border-slate-200 rounded-2xl">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em] mb-1">Last Analysis</p>
                                    <p className="text-sm font-bold text-slate-700 flex items-center gap-2 justify-end">
                                        <Clock size={14} className="text-slate-400" />
                                        {new Date(patient.timestamp || Date.now()).toLocaleTimeString()}
                                    </p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="w-12 h-12 bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center justify-center text-slate-500 transition-colors border border-slate-200"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-8 md:p-10 space-y-10 bg-[#fafafa]/30">
                        {/* Status Matrix */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`rounded-3xl p-8 border ${colors.border} ${colors.bg} relative shadow-sm`}
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <Shield size={18} className={colors.text} />
                                    <h3 className="font-bold text-[10px] uppercase tracking-widest text-slate-400">Risk Assessment</h3>
                                </div>
                                <p className={`text-4xl font-black ${colors.text} tracking-tight`}>{patient.riskCategory?.toUpperCase()}</p>
                                <p className="text-slate-400 text-[10px] font-bold mt-3 tracking-widest uppercase">Verified Trajectory</p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <Activity size={18} className="text-blue-500" />
                                    <h3 className="font-bold text-[10px] uppercase tracking-widest text-slate-400">Probability</h3>
                                </div>
                                <div className="flex items-baseline gap-1">
                                    <p className="text-4xl font-black text-slate-900 tabular-nums">{((patient.probability || 0) * 100).toFixed(1)}</p>
                                    <span className="text-xl font-bold text-slate-300">%</span>
                                </div>
                                <div className="w-full h-1.5 bg-slate-100 rounded-full mt-5 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(patient.probability || 0) * 100}%` }}
                                        className={`h-full bg-blue-500 rounded-full`}
                                    />
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <TrendingUp size={18} className="text-slate-600" />
                                    <h3 className="font-bold text-[10px] uppercase tracking-widest text-slate-400">Certainty</h3>
                                </div>
                                <div className="flex items-baseline gap-1">
                                    <p className="text-4xl font-black text-slate-900 tabular-nums">{((patient.confidence || 0) * 100).toFixed(0)}</p>
                                    <span className="text-xl font-bold text-slate-300">%</span>
                                </div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-4">Model Confidence Score</p>
                            </motion.div>
                        </div>

                        {/* Physiological Profile */}
                        <div className="bg-white rounded-[2rem] p-8 md:p-10 border border-slate-200 shadow-sm">
                            <h3 className="text-xl font-black text-slate-900 mb-8 tracking-tight uppercase">Clinical parameters</h3>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                                {[
                                    { label: 'Age', val: patient.age, sub: 'Identity' },
                                    { label: 'Biomarker 1', val: patient.biomarker1?.toFixed(2), sub: 'Cardiac' },
                                    { label: 'Biomarker 2', val: patient.biomarker2?.toFixed(2), sub: 'Respiratory' },
                                    { label: 'Biomarker 3', val: patient.biomarker3?.toFixed(2), sub: 'Serum' },
                                    { label: 'Comorbidity', val: patient.comorbidity_score?.toFixed(1), sub: 'Complexity' }
                                ].map((stat, i) => (
                                    <div key={i} className="space-y-1">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                                        <p className="text-xl font-black text-slate-800">{stat.val || 'N/A'}</p>
                                        <div className="h-0.5 w-6 bg-slate-100" />
                                        <p className="text-[9px] font-bold text-slate-300 uppercase tracking-[0.2em] pt-1">{stat.sub}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Feature Contribution Graph */}
                        <div className="bg-white rounded-[2rem] border border-slate-200 p-8 md:p-10 shadow-sm">
                            <h3 className="text-xl font-black text-slate-900 mb-2 tracking-tight uppercase">Variance Contribution</h3>
                            <p className="text-slate-400 font-bold text-[10px] tracking-widest uppercase mb-10">Localized Feature Sensitivity Analysis</p>

                            <div className="h-72 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart
                                        data={contributionData}
                                        layout="vertical"
                                        margin={{ left: 100, right: 40, top: 0, bottom: 0 }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                                        <XAxis type="number" hide />
                                        <YAxis
                                            dataKey="feature"
                                            type="category"
                                            tick={{ fontSize: 11, fill: '#64748b', fontWeight: 800 }}
                                            axisLine={false}
                                            tickLine={false}
                                        />
                                        <Tooltip
                                            cursor={{ fill: '#f8fafc' }}
                                            contentStyle={{
                                                backgroundColor: '#fff',
                                                borderRadius: '12px',
                                                border: '1px solid #e2e8f0',
                                                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                                                padding: '12px'
                                            }}
                                            itemStyle={{ fontWeight: 800, color: '#1e293b' }}
                                            labelStyle={{ color: '#64748b', fontWeight: 700, marginBottom: '4px' }}
                                            formatter={(value, name, props) => [`${(value || 0).toFixed(4)}`, props.payload.impact]}
                                        />
                                        <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={20}>
                                            {contributionData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.direction > 0 ? '#f43f5e' : '#10b981'} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* recommendations */}
                        <div className={`rounded-[2rem] border ${colors.border} ${colors.bg} p-8 md:p-10 shadow-sm relative overflow-hidden group`}>
                            <h3 className="text-xl font-black text-slate-900 mb-8 tracking-tight uppercase flex items-center gap-3">
                                <AlertCircle size={22} className={colors.text} />
                                Precision Recommendations
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                                {recommendations.map((rec, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="flex gap-5 bg-white/60 p-6 rounded-2xl border border-white/80"
                                    >
                                        <div className={`w-10 h-10 rounded-xl bg-white ${colors.text} flex items-center justify-center shrink-0 font-black text-lg shadow-sm border ${colors.border}`}>
                                            {idx + 1}
                                        </div>
                                        <div>
                                            <p className="font-black text-slate-900 mb-1">{rec.title}</p>
                                            <p className="text-xs text-slate-500 font-medium leading-relaxed">{rec.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-8 border-t border-slate-100 bg-white flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className={`w-2.5 h-2.5 rounded-full ${patient.isCorrect ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                                Prediction: <span className="text-slate-700">{patient.prediction === 1 ? 'Positive' : 'Negative'}</span> • Actual: <span className="text-slate-700">{patient.outcome === 1 ? 'Positive' : 'Negative'}</span>
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-full md:w-56 py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-800 active:scale-95 transition-all shadow-xl shadow-slate-200"
                        >
                            Dismiss Analysis
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default PatientDetailModal;
