"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { PeraWalletConnect } from "@perawallet/connect";

const peraWallet = new PeraWalletConnect();

interface WalletContextType {
    address: string | null;
    isConnected: boolean;
    connectWallet: () => Promise<void>;
    disconnectWallet: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: React.ReactNode }) {
    const [address, setAddress] = useState<string | null>(null);

    useEffect(() => {
        // Function to setup listeners
        const setupListeners = (connector: any) => {
            if (!connector) return;

            connector.on("session_update", (error: any, payload: any) => {
                if (error) throw error;
                const { accounts } = payload.params[0];
                if (accounts.length > 0) setAddress(accounts[0]);
            });

            connector.on("disconnect", (error: any) => {
                if (error) throw error;
                setAddress(null);
            });
        };

        // Reconnect to session on mount
        peraWallet.reconnectSession().then((accounts) => {
            if (accounts.length > 0) {
                setAddress(accounts[0]);
            }
            // Setup listeners after reconnection attempt
            setupListeners(peraWallet.connector);
        });
    }, []);

    const connectWallet = async () => {
        try {
            const accounts = await peraWallet.connect();
            if (accounts.length > 0) {
                setAddress(accounts[0]);
            }
        } catch (error) {
            console.error("Error connecting wallet:", error);
        }
    };

    const disconnectWallet = () => {
        peraWallet.disconnect();
        setAddress(null);
    };

    return (
        <WalletContext.Provider value={{ address, isConnected: !!address, connectWallet, disconnectWallet }}>
            {children}
        </WalletContext.Provider>
    );
}

export function useWallet() {
    const context = useContext(WalletContext);
    if (context === undefined) {
        throw new Error("useWallet must be used within a WalletProvider");
    }
    return context;
}
