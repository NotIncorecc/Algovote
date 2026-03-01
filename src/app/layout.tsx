import type { Metadata } from "next";
import { WalletProvider } from "@/context/WalletContext";
import "./globals.css";

export const metadata: Metadata = {
    title: "Crypoforge | Decentralized Voting",
    description: "A transparent, tamper-proof voting system on Algorand.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased font-exo2">
                <WalletProvider>
                    {children}
                </WalletProvider>
            </body>
        </html>
    );
}
