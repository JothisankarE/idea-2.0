import React from 'react';
import { LayoutDashboard, Battery, Wifi } from 'lucide-react';

const Header = () => {
    return (
        <header style={{
            height: '80px',
            padding: '0 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--glass-border)',
            background: 'rgba(15, 23, 42, 0.8)',
            backdropFilter: 'blur(8px)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                    width: '40px', height: '40px',
                    background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
                    borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <LayoutDashboard color="white" size={20} />
                </div>
                <div>
                    <h1 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700 }} className="text-gradient">
                        SmartDustbin<span style={{ fontWeight: 400, color: 'var(--text-secondary)' }}>OS</span>
                    </h1>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>System Status: Online</span>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-green)' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'currentColor' }}></div>
                    <span style={{ fontSize: '0.875rem' }}>Connected</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                    <Wifi size={18} />
                    <Battery size={18} />
                </div>
            </div>
        </header>
    );
};

export default Header;
