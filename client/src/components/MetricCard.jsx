import React from 'react';
import { ChevronUp, ChevronDown, Activity } from 'lucide-react';

const MetricCard = ({ title, value, unit, icon: Icon, color, trend }) => {
    // Generate a deterministically random 'chart' for the bg
    const randomHeight = () => Math.floor(Math.random() * 60) + 20;
    
    return (
        <div className="glass-panel col-span-3" style={{ 
            minHeight: '140px', 
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Technical Header */}
            <div style={{ 
                padding: '0.75rem 1rem', 
                borderBottom: '1px solid var(--glass-border)',
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                background: 'rgba(0,0,0,0.2)'
            }}>
                <span className="metric-label" style={{ fontSize: '0.7rem' }}>{title.toUpperCase()}</span>
                <Icon size={16} color={`rgb(${color})`} />
            </div>

            {/* Content Body */}
            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                    <span style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1 }}>{value}</span>
                    <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{unit}</span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: 'auto' }}>
                    <div style={{ 
                        display: 'flex', alignItems: 'center', gap: '4px', 
                        fontSize: '0.75rem', 
                        color: trend === 'CRITICAL' ? 'var(--accent-red)' : 'var(--accent-green)',
                        background: trend === 'CRITICAL' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                        padding: '2px 6px', borderRadius: '4px'
                    }}>
                        {trend === 'CRITICAL' ? <Activity size={12} /> : <Activity size={12} />}
                        {trend || 'STABLE'}
                    </div>
                </div>
            </div>

            {/* Decorative Background Chart effect */}
            <div style={{ 
                position: 'absolute', bottom: 0, right: 0, left: '40%', height: '50%',
                display: 'flex', alignItems: 'flex-end', gap: '4px',
                opacity: 0.1, pointerEvents: 'none'
            }}>
                 {[1,2,3,4,5,6,7].map((i) => (
                     <div key={i} style={{ 
                         flex: 1, 
                         height: `${randomHeight()}%`, 
                         background: `rgb(${color})`,
                         borderRadius: '2px 2px 0 0'
                     }}></div>
                 ))}
            </div>
        </div>
    );
};

export default MetricCard;
