// Main Dashboard
import React, { useState, useEffect } from 'react';
import CameraFeed from './CameraFeed';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Scale, Droplets, Thermometer, User, Trash2, Activity, Server, Wifi, Cpu, AlertTriangle, Wind, Database } from 'lucide-react';

const Dashboard = ({ data, loading }) => {
    // Simulated log messages
    const [logs, setLogs] = useState([]);

    // Module Connections State (Simulated)
    const [modules, setModules] = useState({
        esp32: true,
        database: true,
        servo: true
    });

    const toggleModule = (key) => {
        setModules(prev => ({ ...prev, [key]: !prev[key] }));
    };

    useEffect(() => {
        if (!loading && data && modules.esp32) {
            const newLog = `[${new Date().toLocaleTimeString()}] PKT_RCV: Bin_Main_01 | Signal: -${Math.floor(Math.random() * 10) + 30}dBm`;
            setLogs(prev => [newLog, ...prev].slice(0, 6));
        } else if (!modules.esp32) {
            // Optional: Add disconnect log
        }
    }, [data, loading, modules.esp32]);

    if (loading || !data) {
        return (
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <div className="rec-dot" style={{ width: '20px', height: '20px' }}></div>
                    <p style={{ letterSpacing: '2px', fontSize: '0.8rem' }}>INITIALIZING SYSTEM LINK...</p>
                </div>
            </div>
        );
    }

    // Handle initial state if data is partial
    const current = data.current || {};
    const history = data.history || [];

    // Prepare chart data
    const chartData = history.map(d => ({
        time: new Date(d.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        weight: d.weight,
        humidity: d.humidity
    }));

    // Interactive Module Status Card
    const ModuleStatusCard = ({ label, active, color, icon: Icon, onClick, activityCode }) => (
        <div
            onClick={onClick}
            style={{
                cursor: 'pointer',
                display: 'flex', flexDirection: 'column', gap: '8px',
                padding: '12px 16px', borderRadius: '12px',
                background: active ? `rgba(${color}, 0.1)` : 'rgba(0,0,0,0.3)',
                border: `1px solid ${active ? `rgba(${color}, 0.5)` : 'rgba(255,255,255,0.05)'}`,
                boxShadow: active ? `0 0 15px rgba(${color}, 0.2)` : 'none',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                minWidth: '160px',
                position: 'relative', overflow: 'hidden'
            }}
        >
            {/* Header Row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Icon size={16} color={active ? `rgb(${color})` : '#64748b'} />
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: active ? '#fff' : '#64748b', transition: 'color 0.3s' }}>{label}</span>
                </div>
                {/* On/Off Switch Visual */}
                <div style={{
                    width: '24px', height: '14px', borderRadius: '10px',
                    background: active ? `rgb(${color})` : '#334155',
                    position: 'relative', transition: 'background 0.3s'
                }}>
                    <div style={{
                        width: '10px', height: '10px', borderRadius: '50%', background: '#fff',
                        position: 'absolute', top: '2px', left: active ? '12px' : '2px',
                        transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}></div>
                </div>
            </div>

            {/* Status Text & Progress */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '0.7rem', color: active ? `rgb(${color})` : '#64748b' }}>
                    {active ? 'ONLINE' : 'DISCONNECTED'}
                </span>
                {/* Activity Bar */}
                <div style={{ width: '100%', height: '2px', background: 'rgba(255,255,255,0.1)', marginTop: '4px', overflow: 'hidden' }}>
                    {active && (
                        <div style={{
                            width: '40%', height: '100%',
                            background: `rgb(${color})`,
                            animation: 'scan-line 2s linear infinite', // Reuse scanline animation for progress effect
                            opacity: 0.8
                        }}></div>
                    )}
                </div>
            </div>
        </div>
    );

    return (
        <div className="dashboard-container" style={{ padding: '1.5rem', height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Top Bar - Simplified */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <div>
                    <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#fff' }}>
                        COMMAND CENTER <span style={{ color: 'var(--accent-cyan)' }}>v2.0</span>
                    </h1>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>REAL-TIME MODULE MONITORING</span>
                </div>
                {/* Interactive Status Cards Row */}
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <ModuleStatusCard
                        label="ESP32_LINK"
                        active={modules.esp32}
                        color="16, 185, 129"
                        icon={Wifi}
                        onClick={() => toggleModule('esp32')}
                    />
                    <ModuleStatusCard
                        label="DB_SYNC"
                        active={modules.database}
                        color="6, 182, 212"
                        icon={Database}
                        onClick={() => toggleModule('database')}
                    />
                    <ModuleStatusCard
                        label="SERVO_M"
                        active={modules.servo}
                        color="139, 92, 246"
                        icon={Cpu}
                        onClick={() => toggleModule('servo')}
                    />
                </div>
            </div>

            {/* Main Quadrant Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', flex: 1 }}>

                {/* CARD 1: WASTE MANAGEMENT (Capacity & Weight) */}
                <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: '1rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Trash2 size={20} color="var(--accent-purple)" />
                            <span style={{ fontWeight: 700, letterSpacing: '0.05em' }}>CONTAINMENT STATUS</span>
                        </div>
                        <span style={{ fontSize: '0.8rem', color: 'var(--accent-purple)' }}>BIN_ID_001</span>
                    </div>

                    <div style={{ flex: 1, padding: '1.5rem', display: 'flex', gap: '2rem' }}>
                        {/* Major Visual: Liquid Fill */}
                        <div style={{ flex: '0 0 120px', display: 'flex', justifyContent: 'center' }}>
                            <div style={{
                                width: '100px', height: '100%',
                                background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px',
                                position: 'relative', overflow: 'hidden'
                            }}>
                                <div style={{
                                    position: 'absolute', bottom: 0, left: 0, right: 0,
                                    height: `${current.fillLevel}%`,
                                    background: current.fillLevel > 80 ? 'linear-gradient(0deg, #b91c1c, #ef4444)' : 'linear-gradient(0deg, #4c1d95, #8b5cf6)',
                                    transition: 'height 1s cubic-bezier(0.4, 0, 0.2, 1)'
                                }}></div>
                            </div>
                        </div>

                        {/* Details */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1.5rem' }}>
                            <div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>CURRENT FILL LEVEL</span>
                                <div style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1 }}>
                                    {current.fillLevel}<span style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>%</span>
                                </div>
                                <div style={{
                                    color: current.fillLevel > 80 ? 'var(--accent-red)' : 'var(--accent-green)',
                                    fontSize: '0.9rem', fontWeight: 600, marginTop: '4px'
                                }}>
                                    {current.fillLevel > 80 ? '⚠ CRITICAL CAPACITY' : '✓ NORMAL LEVELS'}
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '2rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                <div>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>NET WEIGHT</span>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff' }}>
                                        {current.weight} <span style={{ fontSize: '1rem' }}>kg</span>
                                    </div>
                                </div>
                                <div>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>LAST EMPTIED</span>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff' }}>
                                        2h <span style={{ fontSize: '1rem' }}>ago</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CARD 2: SECURITY FEED (Camera & Proximity) */}
                <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <div style={{ padding: '1rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10, background: 'rgba(15,23,42,0.95)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <User size={20} color="var(--accent-red)" />
                            <span style={{ fontWeight: 700, letterSpacing: '0.05em' }}>SURVEILLANCE</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '0.8rem', color: 'var(--accent-red)' }}>REC ●</span>
                        </div>
                    </div>
                    {/* Reuse CameraFeed but make it fill the space flexily */}
                    <div style={{ flex: 1, position: 'relative' }}>
                        <CameraFeed distance={current.personDistance} />
                    </div>
                    {/* Overlay Info for Proximity */}
                    <div style={{
                        padding: '1rem', background: '#0f172a', borderTop: '1px solid var(--glass-border)',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}>
                        <div>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>PROXIMITY SENSOR</span>
                            <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                                {current.personDistance} cm <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 400 }}>DETECTED</span>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: current.personDistance < 50 ? 'var(--accent-red)' : 'var(--accent-green)' }}>
                            <AlertTriangle size={16} />
                            <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{current.personDistance < 50 ? 'OBJECT CLOSE' : 'CLEAR'}</span>
                        </div>
                    </div>
                </div>

                {/* CARD 3: ATMOSPHERICS (Temp, Humidity) */}
                <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: '1rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Wind size={20} color="var(--accent-cyan)" />
                            <span style={{ fontWeight: 700, letterSpacing: '0.05em' }}>ATMOSPHERICS</span>
                        </div>
                    </div>
                    <div style={{ flex: 1, padding: '1.5rem', display: 'flex', gap: '1px', background: 'rgba(255,255,255,0.02)' }}>
                        {/* Temp */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                            <div style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <svg style={{ position: 'absolute', transform: 'rotate(-90deg)' }} width="120" height="120">
                                    <circle cx="60" cy="60" r="54" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="none" />
                                    <circle cx="60" cy="60" r="54" stroke="var(--accent-red)" strokeWidth="8" fill="none"
                                        strokeDasharray={339} strokeDashoffset={339 - (339 * (current.temperature / 50))} strokeLinecap="round"
                                    />
                                </svg>
                                <Thermometer size={32} color="var(--accent-red)" />
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '2rem', fontWeight: 700 }}>{current.temperature}°C</div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>INTERNAL TEMP</span>
                            </div>
                        </div>

                        <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>

                        {/* Scale/Humidity */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                            <div style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <svg style={{ position: 'absolute', transform: 'rotate(-90deg)' }} width="120" height="120">
                                    <circle cx="60" cy="60" r="54" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="none" />
                                    <circle cx="60" cy="60" r="54" stroke="var(--accent-cyan)" strokeWidth="8" fill="none"
                                        strokeDasharray={339} strokeDashoffset={339 - (339 * (current.humidity / 100))} strokeLinecap="round"
                                    />
                                </svg>
                                <Droplets size={32} color="var(--accent-cyan)" />
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '2rem', fontWeight: 700 }}>{current.humidity}%</div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>REL. HUMIDITY</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CARD 4: SYSTEM ANALYTICS (Charts & Logs) */}
                <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ padding: '1rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Activity size={20} color="var(--accent-green)" />
                            <span style={{ fontWeight: 700, letterSpacing: '0.05em' }}>LIVE ANALYTICS</span>
                        </div>
                    </div>

                    {/* Chart Area */}
                    <div style={{ flex: 2, padding: '1rem' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorW" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="time" hide />
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }} />
                                <Area type="monotone" dataKey="weight" stroke="#8b5cf6" strokeWidth={3} fillUrl="url(#colorW)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Logs Area (Mini Terminal) */}
                    <div style={{
                        flex: 1,
                        background: '#0f172a',
                        borderTop: '1px solid var(--glass-border)',
                        padding: '1rem',
                        fontFamily: 'monospace', fontSize: '0.75rem',
                        overflow: 'hidden',
                        display: 'flex', flexDirection: 'column', gap: '4px'
                    }}>
                        {logs.map((log, i) => (
                            <div key={i} style={{ opacity: 1 - (i * 0.2), color: i === 0 ? '#fff' : 'var(--text-secondary)' }}>
                                <span style={{ color: 'var(--accent-green)', marginRight: '8px' }}>$</span>{log}
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
