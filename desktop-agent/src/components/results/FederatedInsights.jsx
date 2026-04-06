import React from 'react';
import { motion } from 'framer-motion';
import { Network, Shield, TrendingUp, Users, Database, Lock, Zap, Globe, Share2 } from 'lucide-react';

/**
 * Federated Learning Insights Component - Glassmorphic Version
 * Shows collaboration impact, network statistics, and privacy metrics
 */
const FederatedInsights = ({ results }) => {
    // Simulated federated learning metrics
    const federatedMetrics = {
        networkSize: 12,
        totalPatients: 15420,
        yourContribution: results?.totalCount || 0,
        contributionPercent: ((results?.totalCount || 0) / 15420) * 100,
        globalModelAccuracy: 89.3,
        localModelAccuracy: results?.accuracy || 0,
        improvementFromFederated: 4.7,
        roundsCompleted: 8,
        privacyPreserved: 100,
        dataShared: 0,
        weightsShared: true
    };

    const impactMetrics = [
        {
            icon: TrendingUp,
            label: 'Network Expansion',
            value: `+${federatedMetrics.improvementFromFederated.toFixed(1)}%`,
            description: 'Accuracy gain via collaborative feature learning',
            color: 'emerald',
            bg: 'bg-emerald-500/10',
            border: 'border-emerald-500/20',
            text: 'text-emerald-400'
        },
        {
            icon: Users,
            label: 'Consortium Size',
            value: federatedMetrics.networkSize,
            description: 'Participating healthcare institutions',
            color: 'blue',
            bg: 'bg-blue-500/10',
            border: 'border-blue-500/20',
            text: 'text-blue-400'
        },
        {
            icon: Database,
            label: 'Collective Intelligence',
            value: federatedMetrics.totalPatients.toLocaleString(),
            description: 'Pooled non-identifiable patient data points',
            color: 'purple',
            bg: 'bg-purple-500/10',
            border: 'border-purple-500/20',
            text: 'text-purple-400'
        },
        {
            icon: Shield,
            label: 'Privacy Protocol',
            value: `${federatedMetrics.privacyPreserved}%`,
            description: 'Data remains behind hospital firewalls',
            color: 'indigo',
            bg: 'bg-indigo-500/10',
            border: 'border-indigo-500/20',
            text: 'text-indigo-400'
        }
    ];

    return (
        <div className="space-y-8">
            {/* Header Banner - Ultra Premium Glass */}
            <div className="glass-card rounded-[2.5rem] p-10 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden bg-gradient-to-br from-indigo-600/20 via-primary-600/10 to-purple-600/20 backdrop-blur-3xl">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 blur-[150px] pointer-events-none" />
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-purple-500/10 blur-[150px] pointer-events-none" />

                <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
                    <div className="w-24 h-24 bg-white/10 backdrop-blur-xl rounded-[2rem] flex items-center justify-center border border-white/20 shadow-inner group">
                        <Network size={48} className="text-white group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div>
                        <h2 className="text-5xl font-black text-white mb-2 tracking-tighter uppercase whitespace-nowrap">Federated Ecosystem</h2>
                        <p className="text-white/60 text-xl font-medium flex items-center gap-2">
                            Secure Multi-Institutional Knowledge Transfer
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-black/20 p-8 rounded-3xl border border-white/5 space-y-2">
                        <p className="text-indigo-300/[0.4] text-xs font-black uppercase tracking-[0.3em]">Local Contribution</p>
                        <p className="text-5xl font-black text-white tabular-nums">{federatedMetrics.yourContribution.toLocaleString()}</p>
                        <div className="flex items-center gap-2">
                            <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                                <motion.div initial={{ width: 0 }} animate={{ width: `${federatedMetrics.contributionPercent}%` }} className="h-full bg-indigo-500" />
                            </div>
                            <p className="text-indigo-300/60 text-[10px] font-black uppercase tracking-widest">{federatedMetrics.contributionPercent.toFixed(2)}% Yield</p>
                        </div>
                    </div>
                    <div className="bg-black/20 p-8 rounded-3xl border border-white/5 space-y-2">
                        <p className="text-indigo-300/[0.4] text-xs font-black uppercase tracking-[0.3em]">Global Sync Cycles</p>
                        <p className="text-5xl font-black text-white tabular-nums">{federatedMetrics.roundsCompleted}</p>
                        <p className="text-indigo-300/60 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                            <Share2 size={12} /> Encrypted Parameter Averaging
                        </p>
                    </div>
                    <div className="bg-black/20 p-8 rounded-3xl border border-white/5 space-y-2">
                        <p className="text-indigo-300/[0.4] text-xs font-black uppercase tracking-[0.3em]">Global Sensitivity</p>
                        <p className="text-5xl font-black text-white tabular-nums">{federatedMetrics.globalModelAccuracy.toFixed(1)}%</p>
                        <p className="text-emerald-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                            Peak Network Performance
                        </p>
                    </div>
                </div>
            </div>

            {/* Impact Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {impactMetrics.map((metric, idx) => {
                    const Icon = metric.icon;
                    return (
                        <motion.div
                            key={metric.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className={`glass-card rounded-3xl p-8 border-2 ${metric.border} ${metric.bg} hover:scale-[1.05] transition-all duration-300 shadow-xl`}
                        >
                            <div className={`w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 border border-white/10 ${metric.text}`}>
                                <Icon size={32} />
                            </div>
                            <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-3">{metric.label}</h3>
                            <p className="text-4xl font-black text-white mb-2">{metric.value}</p>
                            <p className="text-xs text-white/50 font-medium leading-relaxed">{metric.description}</p>
                        </motion.div>
                    );
                })}
            </div>

            {/* Performance Differential */}
            <div className="glass-card rounded-[2.5rem] border border-white/10 p-10 md:p-12 overflow-hidden shadow-2xl relative">
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/5 blur-[100px] pointer-events-none" />
                <h3 className="text-3xl font-black text-white mb-10 tracking-tighter uppercase whitespace-nowrap">Benchmarking Collaborative Gain</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="bg-white/5 rounded-3xl p-8 border border-white/5 relative group">
                        <div className="flex items-center justify-between mb-6">
                            <h4 className="text-sm font-black text-white/40 uppercase tracking-widest">Localized Subset</h4>
                            <span className="px-4 py-1 bg-white/10 text-white/60 rounded-full text-[10px] font-black tracking-widest uppercase border border-white/10">Base Model</span>
                        </div>
                        <div className="flex items-baseline gap-3 mb-6">
                            <span className="text-7xl font-black text-white leading-none">{(federatedMetrics.localModelAccuracy || 0).toFixed(1)}</span>
                            <span className="text-2xl font-bold text-white/30">%</span>
                        </div>
                        <p className="text-white/50 font-medium text-sm">Restricted to internal demographic ({federatedMetrics.yourContribution} cases).</p>
                    </div>

                    <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border-2 border-emerald-500/30 rounded-3xl p-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4">
                            <Zap className="text-emerald-400 animate-pulse" size={40} />
                        </div>
                        <div className="flex items-center justify-between mb-6">
                            <h4 className="text-sm font-black text-white/40 uppercase tracking-widest">Federated Intelligence</h4>
                            <span className="px-4 py-1 bg-emerald-500 text-black rounded-full text-[10px] font-black tracking-widest uppercase">Augmented</span>
                        </div>
                        <div className="flex items-baseline gap-3 mb-2">
                            <span className="text-7xl font-black text-white leading-none">{federatedMetrics.globalModelAccuracy.toFixed(1)}</span>
                            <span className="text-2xl font-bold text-white/30">%</span>
                            <div className="ml-auto flex items-center gap-1 text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-xl">
                                <TrendingUp size={16} />
                                <span className="text-lg font-black tracking-tighter">+{federatedMetrics.improvementFromFederated.toFixed(1)}%</span>
                            </div>
                        </div>
                        <p className="text-white/70 font-bold text-sm mb-4">Meta-learned from {federatedMetrics.totalPatients.toLocaleString()} multi-site trajectories.</p>
                        <div className="w-full h-2 bg-emerald-500/10 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${federatedMetrics.globalModelAccuracy}%` }} className="h-full bg-emerald-500" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Multi-layered Privacy Stack */}
            <div className="glass-card rounded-[2.5rem] border border-white/10 p-10 md:p-12 shadow-2xl bg-gradient-to-br from-indigo-500/5 to-purple-500/5">
                <div className="flex items-center gap-6 mb-10">
                    <div className="w-16 h-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center border border-indigo-500/20 group">
                        <Lock className="text-indigo-400 group-hover:scale-110 transition-transform" size={32} />
                    </div>
                    <div>
                        <h3 className="text-3xl font-black text-white tracking-tighter uppercase">Cryptographic Isolation Guard</h3>
                        <p className="text-white/40 font-bold text-sm tracking-widest uppercase">Verified Absolute Data Localization</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { icon: Shield, label: 'Record Exposure', val: 'Zero Trace', desc: 'No raw patient rows ever egressed', color: 'emerald' },
                        { icon: Database, label: 'Payload Mode', val: 'Delta Weights', desc: 'Mathematical abstractions only', color: 'indigo' },
                        { icon: Lock, label: 'Entropy Level', val: 'AES-XTS-512', desc: 'Symmetric hardware encryption', color: 'purple' }
                    ].map((item, i) => (
                        <div key={i} className="bg-white/5 rounded-3xl p-8 border border-white/10 space-y-4">
                            <div className={`w-12 h-12 rounded-xl bg-${item.color}-500/10 flex items-center justify-center text-${item.color}-400 border border-${item.color}-500/20`}>
                                <item.icon size={24} />
                            </div>
                            <div>
                                <h4 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-1">{item.label}</h4>
                                <p className="text-2xl font-black text-white mb-2">{item.val}</p>
                                <p className="text-xs text-white/50 font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Protocol Flow */}
            <div className="glass-card rounded-[2.5rem] border border-white/10 p-10 md:p-12 shadow-2xl">
                <h3 className="text-3xl font-black text-white mb-12 tracking-tighter uppercase text-center">Federated Orchestration Cycle</h3>
                <div className="flex flex-col md:flex-row items-start justify-between gap-12 relative">
                    <div className="hidden md:block absolute top-10 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    {[
                        { step: '01', title: 'Local Compute', desc: 'On-device training on internal repositories.' },
                        { step: '02', title: 'Delta Encrypt', desc: 'Gradient parameters abstracted & secured.' },
                        { step: '03', title: 'Cluster Sync', desc: 'Multi-node aggregation at central nexus.' },
                        { step: '04', title: 'Relay Update', desc: 'Enhanced meta-model redeployed globally.' }
                    ].map((step, i) => (
                        <div key={i} className="flex-1 text-center relative z-10 space-y-6">
                            <div className="w-20 h-20 bg-indigo-500 rounded-[1.5rem] flex items-center justify-center text-white mx-auto shadow-2xl shadow-indigo-500/20 font-black text-2xl border-4 border-slate-900 group-hover:scale-110 transition-transform">
                                {step.step}
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-black text-xl text-white tracking-tight">{step.title}</h4>
                                <p className="text-sm text-white/40 font-medium leading-relaxed px-4">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FederatedInsights;
