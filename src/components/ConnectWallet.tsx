"use client";

import { useWallet } from "@/context/WalletContext";
import { Wallet, LogOut } from "lucide-react";

export function ConnectButton() {
    const { address, isConnected, connectWallet, disconnectWallet } = useWallet();

    if (isConnected) {
        return (
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-lg">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-sm font-mono text-primary truncate max-w-[120px]">
                        {address?.slice(0, 6)}...{address?.slice(-4)}
                    </span>
                </div>
                <button
                    onClick={disconnectWallet}
                    className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                    title="Disconnect"
                >
                    <LogOut className="w-5 h-5" />
                </button>
            </div>
        );
    }

    return (
        <button
            onClick={connectWallet}
            className="btn-secondary flex items-center gap-2"
        >
            <Wallet className="w-4 h-4" />
            Connect Pera Wallet
        </button>
    );
}
