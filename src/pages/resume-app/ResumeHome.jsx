import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ResumeHome = () => {
    return (
        <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center text-center px-6">
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tighter mb-6 max-w-4xl mx-auto">
                Build a Resume That <span className="text-indigo-600">Gets Read.</span>
            </h1>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
                Create a professional, ATS-friendly resume in minutes. No clutter, just clean design and powerful content.
            </p>

            <Link
                to="/builder"
                className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full bg-slate-900 px-8 font-medium text-white transition-all duration-300 hover:bg-slate-800 hover:ring-2 hover:ring-slate-900 hover:ring-offset-2"
            >
                <span className="mr-2">Start Building</span>
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
        </div>
    );
};

export default ResumeHome;
