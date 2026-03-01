import Link from "next/link";
import { Vote, Shield, Zap, ArrowRight } from "lucide-react";
import { ConnectButton } from "@/components/ConnectWallet";
import { BlockchainBackground } from "@/components/BlockchainBackground";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-[#0F0F23]">
            <div className="z-10 w-full max-w-5xl items-center justify-between text-sm flex mb-20">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                        <Vote className="text-background w-6 h-6" />
                    </div>
                    <span className="text-xl font-bold font-heading tracking-wider">ALGOVOTE</span>
                </div>
                <ConnectButton />
            </div>

            <div className="flex flex-col items-center text-center space-y-8 max-w-3xl">
                <h1 className="text-5xl md:text-7xl font-bold font-heading leading-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    The Future of Trustless Democracy
                </h1>
                <p className="text-xl text-slate-400 max-w-2xl font-exo2">
                    Secure, transparent, and immutable voting powered by the Algorand blockchain.
                    Your voice, recorded forever on the ledger.
                </p>
                <div className="flex gap-4 pt-4">
                    <Link href="/dashboard" className="btn-primary flex items-center gap-2">
                        Enter Dashboard <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button className="btn-secondary font-exo2">View active polls</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 w-full max-w-6xl">
                <div className="glass-card p-8 space-y-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                        <Shield className="text-primary w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold font-heading">Tamper-Proof</h3>
                    <p className="text-slate-400 font-exo2 text-sm leading-relaxed">
                        Every vote is a permanent transaction on the Algorand blockchain,
                        making results immutable and auditable by anyone.
                    </p>
                </div>
                <div className="glass-card p-8 space-y-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                        <Zap className="text-primary w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold font-heading">Instant Finality</h3>
                    <p className="text-slate-400 font-exo2 text-sm leading-relaxed">
                        Algorand's pure proof-of-stake consensus ensures your vote is confirmed
                        in under 3 seconds with absolute finality.
                    </p>
                </div>
                <div className="glass-card p-8 space-y-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                        <Shield className="text-primary w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold font-heading">Transparent</h3>
                    <p className="text-slate-400 font-exo2 text-sm leading-relaxed">
                        Open-source and decentralized. Anyone can verify the tallying process
                        by scanning the public ledger.
                    </p>
                </div>
            </div>

            <footer className="mt-32 text-slate-500 text-sm font-exo2">
                © 2026 Crypoforge. Built for the future of governance.
            </footer>
        </main>
    );
}
