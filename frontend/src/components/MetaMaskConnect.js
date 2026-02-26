import React, { useState } from 'react';
import { ethers } from 'ethers';

/**
 * MetaMaskConnect component
 * Handles connecting to MetaMask and displaying the connected account.
 */
function MetaMaskConnect({ onConnect }) {
  const [account, setAccount] = useState(null);
  const [error, setError] = useState(null);

  // Connect to MetaMask wallet
  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const provider = new ethers.providers.Web3Provider(window.ethereum);
        await provider.send('eth_requestAccounts', []);
        const signer = provider.getSigner();
        const address = await signer.getAddress();
        setAccount(address);
        setError(null);
        if (onConnect) onConnect(provider, signer, address);
      } catch (err) {
        setError('User rejected connection or error occurred.');
      }
    } else {
      setError('MetaMask is not installed.');
    }
  };

  return (
    <div style={{ marginBottom: 16 }}>
      {account ? (
        <span>Connected: {account}</span>
      ) : (
        <button onClick={connectWallet}>Connect MetaMask</button>
      )}
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </div>
  );
}

export default MetaMaskConnect; 