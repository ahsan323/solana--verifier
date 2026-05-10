"use client";

import { useState } from "react";

export default function Home() {

  const [walletAddress, setWalletAddress] = useState("");

  const connectWallet = async () => {

    const { solana } = window as any;

    if (solana && solana.isPhantom) {

      const response = await solana.connect();

      setWalletAddress(response.publicKey.toString());

    } else {

      alert("Install Phantom Wallet");

    }
  };

  return (

    <div className="p-10">

      <h1 className="text-4xl font-bold">
       umt
       
      </h1>

      <h2 className="text-2xl mt-5">
        Solana Certificate Verification MVP
      </h2>

      <p className="mt-5">
        Blockchain-based certificate verification system.
      </p>

      <button
        onClick={connectWallet}
        className="bg-purple-600 text-white px-5 py-2 mt-5 rounded"
      >
        Connect Phantom Wallet
      </button>

      <p className="mt-5">
        Wallet Address:
      </p>

      <p className="break-all">
        {walletAddress}
      </p>

      <input
        className="border p-2 mt-5 w-full"
        placeholder="Enter Certificate Hash"
      />

      <button
        className="bg-black text-white px-5 py-2 mt-5 rounded"
      >
        Verify Certificate
      </button>

    </div>
  );
}