import React from 'react';
import { NavLink } from 'react-router-dom';
import { FileText } from 'lucide-react';

const ResumeNavbar = () => {
    return (
        <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-50 print:hidden">
            <div className="flex items-center gap-2">
                <div className="p-2 bg-slate-900 rounded-lg text-white">
                    <FileText size={20} />
                </div>
                <span className="font-bold text-lg text-slate-900 tracking-tight">AI Resume Builder</span>
            </div>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                <NavItem to="/builder" label="Builder" />
                <NavItem to="/preview" label="Preview" />
                <NavItem to="/proof" label="Proof" />
            </div>

            <div className="w-24">
                {/* Spacer or User Profile placeholder */}
            </div>
        </nav>
    );
};

const NavItem = ({ to, label }) => {
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `px-4 py-1.5 rounded-md text-sm font-medium transition-all ${isActive
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`
            }
        >
            {label}
        </NavLink>
    );
};

export default ResumeNavbar;
