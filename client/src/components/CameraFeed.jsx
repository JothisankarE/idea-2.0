import React from 'react';
import { Camera, Maximize } from 'lucide-react';

const CameraFeed = ({ distance }) => {
    // Simulate person detection based on distance
    const personDetected = distance && distance < 150;

    return (
        <div className="glass-panel col-span-8 camera-feed" style={{ minHeight: '100%', position: 'relative', overflow: 'hidden' }}>
            <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(45deg, #1e293b, #0f172a)',
                backgroundImage: 'url("https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.5,
                filter: 'grayscale(10%) contrast(1.2)'
            }}></div>

            <div className="camera-overlay" style={{ padding: '1rem' }}>
                {/* Top Bar */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(4px)',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    border: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '8px', height: '8px', background: 'var(--accent-red)', borderRadius: '50%', boxShadow: '0 0 8px var(--accent-red)' }}></div>
                        <span style={{ color: '#fff', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '1px' }}>REQ_LIVE_FEED_01</span>
                    </div>
                    <span style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--accent-cyan)' }}>1280x720 • 30FPS</span>
                </div>

                {/* Center Target */}
                {personDetected && (
                    <div style={{
                        position: 'absolute', top: '50%', left: '50%',
                        transform: 'translate(-50%, -50%)',
                        border: '2px solid var(--accent-red)',
                        width: '240px', height: '240px',
                        borderRadius: '0', // More rigid box for tech feel
                        boxShadow: '0 0 20px rgba(239, 68, 68, 0.2)',
                    }}>
                        {/* Corners */}
                        <div style={{ position: 'absolute', top: '-2px', left: '-2px', width: '20px', height: '20px', borderTop: '4px solid var(--accent-red)', borderLeft: '4px solid var(--accent-red)' }}></div>
                        <div style={{ position: 'absolute', bottom: '-2px', right: '-2px', width: '20px', height: '20px', borderBottom: '4px solid var(--accent-red)', borderRight: '4px solid var(--accent-red)' }}></div>

                        <div style={{
                            position: 'absolute', top: '-30px', left: '0',
                            background: 'var(--accent-red)',
                            padding: '4px 8px',
                            fontSize: '0.7rem', fontWeight: 'bold', color: 'black',
                            letterSpacing: '1px'
                        }}>
                            TARGET_LOCK [HUMAN]
                        </div>
                        <div style={{
                            position: 'absolute', bottom: '-30px', right: '0',
                            background: 'rgba(0,0,0,0.8)',
                            border: '1px solid var(--accent-red)',
                            padding: '4px 8px',
                            fontSize: '0.7rem', color: 'var(--accent-red)',
                            fontFamily: 'monospace'
                        }}>
                            PROXIMITY: {distance} CM
                        </div>
                    </div>
                )}

                {/* Tech Grid Overlay */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                    pointerEvents: 'none'
                }}></div>

                <div className="scan-line"></div>
            </div>
        </div>
    );
};

export default CameraFeed;
