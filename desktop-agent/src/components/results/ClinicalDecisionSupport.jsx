import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Activity, Stethoscope, BedDouble, Users, TrendingUp, Download, ShieldAlert } from 'lucide-react';

/**
 * Clinical Decision Support Component - Glassmorphic Version
 * Provides actionable recommendations and priority patient lists
 */
const ClinicalDecisionSupport = ({ priorityPatients = [], biomarkerStats = {}, totalPatients = 1, onPatientClick }) => {
    if (!priorityPatients || priorityPatients.length === 0) {
        return (
            <div className="glass-card rounded-2xl p-12 text-center border border-white/10">
                <ShieldAlert className="mx-auto text-white/20 mb-4" size={48} />
                <p className="text-white/60 text-lg font-medium">No high-risk patients identified for clinical priority</p>
            </div>
        );
    }

    const highRiskCount = biomarkerStats?.high?.count || 0;
    const mediumRiskCount = biomarkerStats?.medium?.count || 0;

    // Generate resource allocation recommendations
    const getResourceRecommendations = () => {
        const recommendations = [];

        if (highRiskCount > 0) {
            const icuBeds = Math.ceil(highRiskCount * 0.3);
            recommendations.push({
                icon: BedDouble,
                title: 'ICU Capacity Planning',
                description: `Recommend reserving ${icuBeds} ICU beds for high-risk clinical trajectories`,
                priority: 'high',
                action: 'Coordinate with ICU management'
            });
        }

        if (highRiskCount + mediumRiskCount > 10) {
            recommendations.push({
                icon: Users,
                title: 'Staff Allocation',
                description: `Increase nursing staff ratio for ${highRiskCount + mediumRiskCount} at-risk patients`,
                priority: 'medium',
                action: 'Schedule additional clinical staff'
            });
        }

        if (biomarkerStats?.high?.avgBiomarker1 > 80) {
            recommendations.push({
                icon: Stethoscope,
                title: 'Specialist Consultation',
                description: 'Significantly elevated Cardiac Biomarkers detected in high-risk cohort',
                priority: 'high',
                action: 'Schedule cardiology specialist reviews'
            });
        }

        recommendations.push({
            icon: Activity,
            title: 'Continuous Monitoring',
            description: `${highRiskCount} patients require immediate telemetry-assisted vital signs tracking`,
            priority: 'high',
            action: 'Deploy telemetry units'
        });

        return recommendations;
    };

    const recommendations = getResourceRecommendations();

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', icon: 'text-red-400' };
            case 'medium': return { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', icon: 'text-amber-400' };
            default: return { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400', icon: 'text-blue-400' };
        }
    };

    const exportPriorityList = () => {
        const csv = [
            ['Rank', 'Patient ID', 'Risk Score', 'Confidence', 'Age', 'Biomarker1', 'Biomarker2', 'Biomarker3', 'Recommendation'].join(','),
            ...priorityPatients.map((p, idx) => [
                idx + 1,
                p.patientId,
                ((p.probability || 0) * 100).toFixed(1),
                ((p.confidence || 0) * 100).toFixed(1),
                p.age || 'N/A',
                p.biomarker1?.toFixed(2) || 'N/A',
                p.biomarker2?.toFixed(2) || 'N/A',
                p.biomarker3?.toFixed(2) || 'N/A',
                'Immediate clinical assessment required'
            ].join(','))
        ].join('\n');

        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `fedral_priority_list_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
    };

    return (
        <div className="space-y-8">
            {/* Header Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card rounded-3xl p-8 border border-red-500/20 bg-gradient-to-br from-red-500/5 to-transparent"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <AlertCircle className="text-red-400" size={24} />
                        <h3 className="font-black text-xs uppercase tracking-widest text-white/40">Critical Priority</h3>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-black text-white">{priorityPatients.length}</span>
                        <span className="text-lg font-bold text-white/40 uppercase">Individuals</span>
                    </div>
                    <p className="text-sm font-medium text-white/60 mt-3 italic">Identified for immediate clinical intervention</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card rounded-3xl p-8 border border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-transparent"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <Activity className="text-amber-400" size={24} />
                        <h3 className="font-black text-xs uppercase tracking-widest text-white/40">Total At-Risk</h3>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-black text-white">{highRiskCount + mediumRiskCount}</span>
                        <span className="text-lg font-bold text-white/40 uppercase">Patients</span>
                    </div>
                    <p className="text-sm font-medium text-white/60 mt-3 italic">Combined high and medium risk cohort</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="glass-card rounded-3xl p-8 border border-white/10"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <TrendingUp className="text-white/40" size={24} />
                        <h3 className="font-black text-xs uppercase tracking-widest text-white/40">Prevalence Index</h3>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-black text-white">
                            {((highRiskCount / (totalPatients || 1)) * 100).toFixed(1)}
                        </span>
                        <span className="text-xl font-black text-white/40">%</span>
                    </div>
                    <p className="text-sm font-medium text-white/60 mt-3 italic">Of total localized patient population</p>
                </motion.div>
            </div>

            {/* Priority Patient List */}
            <div className="glass-card rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
                <div className="bg-red-500/10 border-b border-white/10 px-8 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                        <h3 className="text-2xl font-black text-white tracking-tight flex items-center gap-3">
                            <ShieldAlert className="text-red-400" size={24} />
                            Critical Intervention Queue
                        </h3>
                        <p className="text-white/60 font-medium mt-1">Algorithmic prioritization based on clinical risk indicators</p>
                    </div>
                    <button
                        onClick={exportPriorityList}
                        className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest transition-all hover:scale-105 active:scale-95 flex items-center gap-3 shadow-lg shadow-red-500/20"
                    >
                        <Download size={18} />
                        Export Triage List
                    </button>
                </div>

                <div className="divide-y divide-white/5 max-h-[500px] overflow-y-auto">
                    {priorityPatients.map((patient, idx) => (
                        <motion.div
                            key={patient.patientId}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: idx * 0.05 }}
                            onClick={() => onPatientClick && onPatientClick(patient)}
                            className="p-8 hover:bg-white/5 cursor-pointer transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group"
                        >
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-rose-600 text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg shadow-red-500/20 group-hover:scale-110 transition-transform">
                                    #{idx + 1}
                                </div>
                                <div>
                                    <p className="font-mono font-black text-xl text-white group-hover:text-red-400 transition-colors">{patient.patientId || 'UNKNOWN_ID'}</p>
                                    <div className="flex items-center gap-3 mt-2">
                                        <span className="px-3 py-1 bg-white/5 rounded-lg text-xs font-black text-white/60 uppercase">Age: {patient.age || '??'}</span>
                                        <span className="px-3 py-1 bg-red-500/20 rounded-lg text-xs font-black text-red-400 uppercase tracking-widest border border-red-500/20">
                                            Risk: {((patient.probability || 0) * 100).toFixed(1)}%
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-8 w-full md:w-auto">
                                <div className="text-left md:text-right flex-1 md:flex-none min-w-[150px]">
                                    <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-2">Biomarker Trends</p>
                                    <p className="text-sm font-black text-white/80 tracking-wide">
                                        <span className="text-red-400">B1:</span> {patient.biomarker1?.toFixed(1) || '0.0'} •
                                        <span className="text-amber-400"> B2:</span> {patient.biomarker2?.toFixed(1) || '0.0'} •
                                        <span className="text-blue-400"> B3:</span> {patient.biomarker3?.toFixed(1) || '0.0'}
                                    </p>
                                </div>

                                <div className="w-full md:w-40">
                                    <div className="flex justify-between items-center mb-2">
                                        <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Confidence</p>
                                        <p className="text-xs font-black text-white">{((patient.confidence || 0) * 100).toFixed(0)}%</p>
                                    </div>
                                    <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(patient.confidence || 0) * 100}%` }}
                                            className="h-full bg-gradient-to-r from-red-500 to-rose-500 rounded-full"
                                        />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* AI Recommendations */}
            <div className="glass-card rounded-3xl border border-white/10 p-8 shadow-2xl overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 blur-[120px] pointer-events-none" />
                <h3 className="text-2xl font-black text-white mb-8 tracking-tight">Dynamic Resource Orchestration</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {recommendations.map((rec, idx) => {
                        const colors = getPriorityColor(rec.priority);
                        const Icon = rec.icon;

                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className={`glass-card rounded-2xl p-6 border ${colors.border} ${colors.bg} hover:scale-[1.02] transition-transform`}
                            >
                                <div className="flex items-start gap-5">
                                    <div className={`w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center ${colors.icon} shrink-0 border border-white/10`}>
                                        <Icon size={28} />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-black text-lg text-white mb-2">{rec.title}</h4>
                                        <p className="text-white/60 font-medium text-sm leading-relaxed mb-4">{rec.description}</p>
                                        <div className="flex items-center justify-between bg-black/20 rounded-xl px-4 py-3">
                                            <span className={`text-[10px] font-black ${colors.text} uppercase tracking-widest`}>
                                                {rec.priority} Priority
                                            </span>
                                            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">{rec.action}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Protocol Summary Card */}
            <div className="glass-card rounded-3xl p-8 border border-primary-500/30 bg-gradient-to-br from-indigo-500/10 via-transparent to-purple-500/10">
                <h3 className="text-2xl font-black text-white mb-8 tracking-tight flex items-center gap-3">
                    <Stethoscope className="text-primary-400" size={24} />
                    Clinical Implementation Protocols
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {[
                        { title: "Immediate Assessment", desc: `Conduct clinical evaluation for all ${priorityPatients.length} critical priority patients within 120min.` },
                        { title: "Enhanced Monitoring", desc: "Deploy continuous vital signs monitoring for the high-risk cohort (q15min interval)." },
                        { title: "Biomarker Trending", desc: "Repeat biomarker panels every 8 hours to track acute trajectory shifts." },
                        { title: "Multidisciplinary Review", desc: "Convene specialized care team meeting for aggressive intervention planning." }
                    ].map((step, i) => (
                        <div key={i} className="flex gap-5 group">
                            <div className="w-10 h-10 rounded-xl bg-primary-500 text-white flex items-center justify-center shrink-0 font-black text-lg shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform">
                                {i + 1}
                            </div>
                            <div>
                                <p className="font-black text-lg text-white mb-1">{step.title}</p>
                                <p className="text-sm text-white/60 font-medium leading-relaxed">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ClinicalDecisionSupport;
