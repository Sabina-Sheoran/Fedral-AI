import React, { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, AlertCircle, Info, LayoutGrid } from 'lucide-react';

/**
 * Professional Confusion Matrix - Enterprise Slate
 */
const ConfusionMatrix = ({ confusionMatrix, onCellClick }) => {
    if (!confusionMatrix) {
        return (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-slate-400">
                <LayoutGrid className="mx-auto mb-4 opacity-10" size={48} />
                <p className="text-sm font-medium">Performance data unavailable</p>
            </div>
        );
    }

    const { tp = 0, fp = 0, fn = 0, tn = 0 } = confusionMatrix;
    const total = tp + fp + fn + tn || 1;

    const cells = [
        {
            label: 'True Positive',
            value: tp,
            percent: (tp / total) * 100,
            predicted: 'Positive',
            actual: 'Positive',
            bg: 'bg-emerald-50',
            border: 'border-emerald-200',
            text: 'text-emerald-700',
            progress: 'bg-emerald-600'
        },
        {
            label: 'False Positive',
            value: fp,
            percent: (fp / total) * 100,
            predicted: 'Positive',
            actual: 'Negative',
            bg: 'bg-amber-50',
            border: 'border-amber-200',
            text: 'text-amber-700',
            progress: 'bg-amber-500'
        },
        {
            label: 'False Negative',
            value: fn,
            percent: (fn / total) * 100,
            predicted: 'Negative',
            actual: 'Positive',
            bg: 'bg-red-50',
            border: 'border-red-200',
            text: 'text-red-700',
            progress: 'bg-red-600'
        },
        {
            label: 'True Negative',
            value: tn,
            percent: (tn / total) * 100,
            predicted: 'Negative',
            actual: 'Negative',
            bg: 'bg-blue-50',
            border: 'border-blue-200',
            text: 'text-blue-700',
            progress: 'bg-blue-600'
        }
    ];

    const accuracy = ((tp + tn) / total) * 100;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
                {cells.map((cell, idx) => (
                    <div
                        key={idx}
                        className={`rounded-xl p-5 border ${cell.border} ${cell.bg} transition-all hover:shadow-sm`}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <span className={`text-[10px] font-bold uppercase tracking-widest ${cell.text}`}>
                                {cell.label}
                            </span>
                            <span className="text-2xl font-black text-slate-900 leading-none">{cell.value}</span>
                        </div>

                        <div className="space-y-2">
                            <div className="w-full h-1.5 bg-slate-900/5 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${cell.percent}%` }}
                                    className={`h-full ${cell.progress} rounded-full`}
                                />
                            </div>
                            <div className="flex justify-between items-center text-[9px] font-black text-slate-400 uppercase tracking-tighter">
                                <span>Pred: {cell.predicted}</span>
                                <span>True: {cell.actual}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-[#fafafa] rounded-xl p-4 border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-white border border-slate-200 flex items-center justify-center text-blue-600">
                        <CheckCircle2 size={16} />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">Overall Accuracy</p>
                        <p className="text-xl font-black text-slate-900">{accuracy.toFixed(1)}%</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Samples</p>
                    <p className="text-sm font-bold text-slate-700">{total.toLocaleString()}</p>
                </div>
            </div>
        </div>
    );
};

export default memo(ConfusionMatrix);
