import React from 'react';
import { Outlet } from 'react-router-dom';
import ResumeNavbar from './ResumeNavbar';

const ResumeLayout = () => {
    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
            <ResumeNavbar />
            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default ResumeLayout;
