import React, { useState, useMemo, memo } from 'react';
import { Search, Filter, Download, ChevronDown, ChevronUp, AlertCircle, CheckCircle2, AlertTriangle, Users, Calendar } from 'lucide-react';

/**
 * optimized table row component to prevent unnecessary re-renders
 */
const PatientRow = memo(({ patient, onPatientClick }) => {
    const getRiskIcon = (category) => {
        switch (category) {
            case 'high': return <AlertCircle className="text-red-600" size={14} />;
            case 'medium': return <AlertTriangle className="text-amber-600" size={14} />;
            case 'low': return <CheckCircle2 className="text-emerald-600" size={14} />;
            default: return <CheckCircle2 className="text-emerald-600" size={14} />;
        }
    };

    const getRiskBadge = (category) => {
        const styles = {
            high: 'bg-red-50 text-red-700 border-red-200',
            medium: 'bg-amber-50 text-amber-700 border-amber-200',
            low: 'bg-emerald-50 text-emerald-700 border-emerald-200'
        };
        const currentStyle = styles[category] || styles.low;
        return (
            <span className={`px-3 py-1 rounded-md text-[11px] font-bold border ${currentStyle} flex items-center gap-1.5 w-fit`}>
                {getRiskIcon(category)}
                {category?.toUpperCase() || 'LOW'}
            </span>
        );
    };

    return (
        <tr
            onClick={() => onPatientClick(patient)}
            className="hover:bg-[#fafafa] cursor-pointer transition-colors border-b border-slate-100 last:border-0"
        >
            <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-500">
                        <Users size={16} />
                    </div>
                    <span className="font-semibold text-sm text-slate-900 tabular-nums">
                        {patient.patientId}
                    </span>
                </div>
            </td>
            <td className="px-6 py-4 text-sm text-slate-600 font-medium">
                {patient.age}
            </td>
            <td className="px-6 py-4">
                {getRiskBadge(patient.riskCategory)}
            </td>
            <td className="px-6 py-4 text-right">
                <span className="text-sm font-bold text-slate-900 tabular-nums">
                    {(Number(patient.probability || 0) * 100).toFixed(1)}%
                </span>
            </td>
            <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-3 text-xs font-medium text-slate-500">
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-blue-600 rounded-full"
                            style={{ width: `${Number(patient.confidence || 0) * 100}%` }}
                        />
                    </div>
                    {(Number(patient.confidence || 0) * 100).toFixed(0)}%
                </div>
            </td>
            <td className="px-6 py-4 text-right text-sm font-medium text-slate-600 tabular-nums">
                {Number(patient.biomarker1 || 0).toFixed(2)}
            </td>
            <td className="px-6 py-4 text-right text-sm font-medium text-slate-600 tabular-nums">
                {Number(patient.biomarker2 || 0).toFixed(2)}
            </td>
            <td className="px-6 py-4 text-right text-sm font-medium text-slate-600 tabular-nums">
                {Number(patient.biomarker3 || 0).toFixed(2)}
            </td>
        </tr>
    );
});

PatientRow.displayName = 'PatientRow';

const PatientTable = ({ patients = [], onPatientClick }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [riskFilter, setRiskFilter] = useState('all');
    const [sortConfig, setSortConfig] = useState({ key: 'probability', direction: 'desc' });
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 15;

    // Filter and search patients - optimized with useMemo
    const filteredPatients = useMemo(() => {
        if (!patients || !Array.isArray(patients)) return [];

        const lowerSearch = searchTerm.toLowerCase();
        return patients.filter(patient => {
            const matchesSearch = !searchTerm ||
                (patient.patientId || '').toLowerCase().includes(lowerSearch) ||
                String(patient.age || '').includes(searchTerm);

            const matchesRisk = riskFilter === 'all' || patient.riskCategory === riskFilter;

            return matchesSearch && matchesRisk;
        });
    }, [patients, searchTerm, riskFilter]);

    // Sort patients - optimized
    const sortedPatients = useMemo(() => {
        const sorted = [...filteredPatients];
        if (sortConfig.key) {
            sorted.sort((a, b) => {
                const aVal = a[sortConfig.key] ?? 0;
                const bVal = b[sortConfig.key] ?? 0;
                if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
                if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
                return 0;
            });
        }
        return sorted;
    }, [filteredPatients, sortConfig]);

    // Paginate
    const paginatedPatients = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        return sortedPatients.slice(start, start + itemsPerPage);
    }, [sortedPatients, currentPage]);

    const totalPages = Math.ceil(sortedPatients.length / itemsPerPage);

    const handleSort = (key) => {
        setSortConfig(prev => ({
            key,
            direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
        }));
    };

    const SortIcon = ({ columnKey }) => {
        if (sortConfig.key !== columnKey) return <ChevronDown size={14} className="text-slate-300" />;
        return sortConfig.direction === 'asc' ?
            <ChevronUp size={14} className="text-blue-600" /> :
            <ChevronDown size={14} className="text-blue-600" />;
    };

    return (
        <div className="space-y-4">
            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="relative flex-1 w-full">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search patient records..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                    />
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <select
                        value={riskFilter}
                        onChange={(e) => {
                            setRiskFilter(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="flex-1 sm:flex-none px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold uppercase tracking-wider text-slate-700 outline-none"
                    >
                        <option value="all">All Risks</option>
                        <option value="high">High Risk</option>
                        <option value="medium">Medium Risk</option>
                        <option value="low">Low Risk</option>
                    </select>

                    <button
                        onClick={() => { }}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-all flex items-center gap-2"
                    >
                        <Download size={16} />
                        Export
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-[#fafafa] border-b border-slate-200">
                                {[
                                    { key: 'patientId', label: 'ID', align: 'left' },
                                    { key: 'age', label: 'Age', align: 'left' },
                                    { key: 'riskCategory', label: 'Status', align: 'left' },
                                    { key: 'probability', label: 'Risk %', align: 'right' },
                                    { key: 'confidence', label: 'Conf.', align: 'right' },
                                    { key: 'biomarker1', label: 'BM1', align: 'right' },
                                    { key: 'biomarker2', label: 'BM2', align: 'right' },
                                    { key: 'biomarker3', label: 'BM3', align: 'right' }
                                ].map((col) => (
                                    <th
                                        key={col.key}
                                        className={`px-6 py-3 cursor-pointer hover:bg-slate-100 transition-colors ${col.align === 'right' ? 'text-right' : 'text-left'}`}
                                        onClick={() => handleSort(col.key)}
                                    >
                                        <div className={`flex items-center gap-2 ${col.align === 'right' ? 'justify-end' : ''}`}>
                                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                                                {col.label}
                                            </span>
                                            <SortIcon columnKey={col.key} />
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedPatients.map((patient) => (
                                <PatientRow
                                    key={patient.patientId}
                                    patient={patient}
                                    onPatientClick={onPatientClick}
                                />
                            ))}
                        </tbody>
                    </table>

                    {paginatedPatients.length === 0 && (
                        <div className="py-20 text-center">
                            <p className="text-slate-400 font-medium italic">No matching patient records found</p>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="px-6 py-4 bg-[#fafafa] border-t border-slate-200 flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                            Page {currentPage} of {totalPages}
                        </span>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="p-1.5 border border-slate-200 rounded-md bg-white text-slate-600 disabled:opacity-30 transition-all hover:bg-slate-50"
                            >
                                <ChevronDown className="rotate-90" size={16} />
                            </button>
                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="p-1.5 border border-slate-200 rounded-md bg-white text-slate-600 disabled:opacity-30 transition-all hover:bg-slate-50"
                            >
                                <ChevronDown className="-rotate-90" size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default memo(PatientTable);
