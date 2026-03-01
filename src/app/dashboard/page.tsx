"use client";

import { useState, useEffect } from "react";
import { useWallet } from "@/context/WalletContext";
import { ConnectButton } from "@/components/ConnectWallet";
import { CheckCircle2, Lock, Vote as VoteIcon, BarChart3, Users, Clock } from "lucide-react";
import { checkTokenBalance, VOTE_TOKEN_ID } from "@/lib/algorand";
import { BlockchainBackground } from "@/components/BlockchainBackground";

export default function Dashboard() {
    const { address, isConnected } = useWallet();
    const [hasToken, setHasToken] = useState<boolean | null>(null);
    const [balance, setBalance] = useState<number | bigint>(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function verifyAccess() {
            if (isConnected && address) {
                setIsLoading(true);
                const bal = await checkTokenBalance(address, VOTE_TOKEN_ID);
                setBalance(bal);
                setHasToken(Number(bal) > 0);
                setIsLoading(false);
            } else {
                setHasToken(null);
                setIsLoading(false);
            }
        }
        verifyAccess();
    }, [isConnected, address]);

    if (!isConnected) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center p-6 bg-[#0F0F23]">
                <div className="glass-card p-12 max-w-lg text-center space-y-6">
                    <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Lock className="text-primary w-10 h-10" />
                    </div>
                    <h1 className="text-3xl font-bold font-heading">Access Restricted</h1>
                    <p className="text-slate-400 font-exo2">
                        Please connect your Pera Wallet to access the voting dashboard and verify your eligibility.
                    </p>
                    <div className="flex justify-center pt-4">
                        <ConnectButton />
                    </div>
                </div>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#0F0F23]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="text-primary font-heading animate-pulse">VERIFYING ON-CHAIN DATA...</p>
                </div>
            </div>
        );
    }

    if (hasToken === false) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center p-6 bg-[#0F0F23]">
                <div className="glass-card p-12 max-w-lg text-center space-y-6 border-rose-500/30">
                    <div className="w-20 h-20 bg-rose-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Lock className="text-rose-500 w-10 h-10" />
                    </div>
                    <h1 className="text-3xl font-bold font-heading text-rose-500">Not Eligible</h1>
                    <p className="text-slate-400 font-exo2">
                        Your wallet address (<span className="text-primary font-mono">{address?.slice(0, 6)}...</span>) does not hold a
                        <span className="text-primary font-bold"> CAMPUS_VOTE_TOKEN</span>.
                    </p>
                    <p className="text-sm text-slate-500 italic">
                        Tokens are distributed by the election administrator to verified students.
                    </p>
                    <div className="flex justify-center pt-4">
                        <ConnectButton />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <main className="flex min-h-screen flex-col bg-[#0F0F23] text-slate-200 overflow-x-hidden relative">
            <BlockchainBackground />
            {/* Header */}
            <header className="border-b border-white/5 p-6 bg-background/30 backdrop-blur-xl sticky top-0 z-30">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                            <VoteIcon className="text-white w-5 h-5" />
                        </div>
                        <h1 className="text-2xl font-bold font-heading tracking-tight">ALGOVOTE</h1>
                    </div>
                    <ConnectButton />
                </div>
            </header>

            <div className="max-w-7xl mx-auto p-6 lg:p-10 w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Section */}
                <div className="lg:col-span-2 space-y-8">
                    <section className="glass-card p-8 space-y-6">
                        <div className="flex justify-between items-start">
                            <div className="space-y-1">
                                <span className="text-xs text-primary font-bold uppercase tracking-widest">Active Poll</span>
                                <h2 className="text-3xl font-bold font-heading">Student Council President 2026</h2>
                            </div>
                            <div className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-emerald-500/30">
                                <Clock className="w-3 h-3" /> Ends in 14h 22m
                            </div>
                        </div>

                        <p className="text-slate-400 font-exo2">
                            Select your candidate for the upcoming academic year. You have <span className="text-primary font-bold">{balance.toString()} vote token</span>.
                            Voting will transfer this token to the candidate's designated wallet.
                        </p>

                        <div className="space-y-4 pt-4">
                            {['Candidate Alpha', 'Candidate Beta', 'Candidate Gamma'].map((candidate, idx) => (
                                <button
                                    key={candidate}
                                    className="w-full flex items-center justify-between p-6 rounded-xl border border-primary/10 bg-primary/5 hover:bg-primary/10 hover:border-primary/30 transition-all group"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center text-xl font-bold text-primary group-hover:scale-110 transition-transform">
                                            {String.fromCharCode(65 + idx)}
                                        </div>
                                        <div className="text-left">
                                            <h4 className="font-bold text-lg">{candidate}</h4>
                                            <p className="text-xs text-slate-500">Digital ID: CAND_{idx + 1}_ALG</p>
                                        </div>
                                    </div>
                                    <div className="w-6 h-6 rounded-full border-2 border-primary/20 group-hover:border-primary flex items-center justify-center transition-colors">
                                        <div className="w-3 h-3 rounded-full bg-primary scale-0 group-hover:scale-100 transition-transform" />
                                    </div>
                                </button>
                            ))}
                        </div>

                        <button className="btn-primary w-full mt-6 py-4 text-lg font-heading tracking-widest flex items-center justify-center gap-2">
                            CAST YOUR VOTE <CheckCircle2 className="w-5 h-5" />
                        </button>
                    </section>

                    {/* Activity Log */}
                    <section className="glass-card p-8">
                        <h3 className="text-xl font-bold font-heading mb-6 flex items-center gap-2">
                            <Clock className="text-primary w-5 h-5" /> RECENT ACTIVITY
                        </h3>
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center justify-between py-3 border-b border-primary/5 last:border-0 text-sm">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-emerald-500/10 rounded flex items-center justify-center">
                                            <VoteIcon className="text-emerald-500 w-4 h-4" />
                                        </div>
                                        <div>
                                            <span className="text-slate-300 font-medium">Vote recorded</span>
                                            <p className="text-xs text-slate-500 uppercase">TX: {Math.random().toString(36).substring(7)}...</p>
                                        </div>
                                    </div>
                                    <span className="text-slate-500">{i * 5}m ago</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Sidebar */}
                <div className="space-y-8">
                    <section className="glass-card p-8 border-cta/30">
                        <h3 className="text-xl font-bold font-heading mb-6 flex items-center gap-2">
                            <BarChart3 className="text-cta w-5 h-5" /> REAL-TIME TALLY
                        </h3>
                        <div className="space-y-6">
                            {[
                                { name: 'Alpha', votes: 142, color: '#8B5CF6' },
                                { name: 'Beta', votes: 89, color: '#A78BFA' },
                                { name: 'Gamma', votes: 64, color: '#FBBF24' }
                            ].map((item) => (
                                <div key={item.name} className="space-y-2">
                                    <div className="flex justify-between text-sm uppercase tracking-wider font-bold">
                                        <span>{item.name}</span>
                                        <span className="text-primary">{item.votes} Votes</span>
                                    </div>
                                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary transition-all duration-1000"
                                            style={{ width: `${(item.votes / 295) * 100}%`, backgroundColor: item.color }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 pt-6 border-t border-primary/10 flex items-center justify-between text-slate-400">
                            <div className="flex flex-col items-center">
                                <Users className="w-4 h-4 mb-1" />
                                <span className="text-[10px] uppercase">Registered</span>
                                <span className="text-white font-bold">500</span>
                            </div>
                            <div className="flex flex-col items-center border-x border-primary/10 px-6">
                                <VoteIcon className="w-4 h-4 mb-1" />
                                <span className="text-[10px] uppercase">Cast</span>
                                <span className="text-white font-bold">295</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <BarChart3 className="w-4 h-4 mb-1" />
                                <span className="text-[10px] uppercase">Turnout</span>
                                <span className="text-white font-bold">59%</span>
                            </div>
                        </div>
                    </section>

                    <section className="glass-card p-8 bg-primary/5">
                        <h3 className="text-lg font-bold font-heading mb-4">ELIGIBILITY INFO</h3>
                        <ul className="space-y-3 text-sm text-slate-400 font-exo2">
                            <li className="flex gap-2">
                                <div className="mt-1 w-1 h-1 rounded-full bg-primary" />
                                <span>Must hold 1 CVP Token in Pera Wallet.</span>
                            </li>
                            <li className="flex gap-2">
                                <div className="mt-1 w-1 h-1 rounded-full bg-primary" />
                                <span>Wallet must be opted-in to Asset ID: {VOTE_TOKEN_ID}</span>
                            </li>
                            <li className="flex gap-2">
                                <div className="mt-1 w-1 h-1 rounded-full bg-primary" />
                                <span>Voting transfers the token to candidate address.</span>
                            </li>
                        </ul>
                    </section>
                </div>
            </div>
        </main>
    );
}
