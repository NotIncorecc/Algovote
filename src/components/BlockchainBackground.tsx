"use client";

import React, { useEffect, useState } from 'react';

export function BlockchainBackground() {
    const [nodes, setNodes] = useState<{ x: number, y: number, size: number }[]>([]);

    useEffect(() => {
        const initialNodes = Array.from({ length: 15 }).map(() => ({
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 2 + 1
        }));
        setNodes(initialNodes);
    }, []);

    return (
        <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none bg-[#0F0F23]">
            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{ backgroundImage: 'radial-gradient(circle, #8B5CF6 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            {/* Moving Blobs */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] animate-pulse-slow" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/10 rounded-full blur-[120px] animate-pulse-slow delay-2000" />

            {/* Interactive Floating Nodes */}
            {nodes.map((node, i) => (
                <div
                    key={i}
                    className="absolute rounded-full bg-primary/20 animate-float"
                    style={{
                        left: `${node.x}%`,
                        top: `${node.y}%`,
                        width: `${node.size}px`,
                        height: `${node.size}px`,
                        animationDelay: `${i * 0.5}s`,
                        animationDuration: `${7 + Math.random() * 5}s`
                    }}
                />
            ))}

            {/* Connections (SVG) */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.05]">
                <line x1="10%" y1="10%" x2="30%" y2="40%" stroke="#8B5CF6" strokeWidth="0.5" />
                <line x1="30%" y1="40%" x2="50%" y2="20%" stroke="#8B5CF6" strokeWidth="0.5" />
                <line x1="50%" y1="20%" x2="80%" y2="50%" stroke="#8B5CF6" strokeWidth="0.5" />
                <line x1="80%" y1="50%" x2="20%" y2="80%" stroke="#8B5CF6" strokeWidth="0.5" />
            </svg>
        </div>
    );
}
