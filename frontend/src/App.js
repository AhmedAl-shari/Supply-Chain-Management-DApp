import React, { useState } from 'react';
import MetaMaskConnect from './components/MetaMaskConnect';
import RegisterProductForm from './components/RegisterProductForm';
import SupplyChainABI from './SupplyChainABI.json'; // ABI will be added later
import { ethers } from 'ethers';
import ViewProductsTable from './components/ViewProductsTable';
import UpdateStatusForm from './components/UpdateStatusForm';

// Placeholder components for each page
function Home() {
  return <div><h2>Home</h2><p>Welcome to the Supply Chain Management DApp. Track products transparently and securely using blockchain.</p></div>;
}
function RegisterProduct() {
  return <div><h2>Register Product</h2><p>Form to register a new product will go here.</p></div>;
}
function ViewProducts() {
  return <div><h2>View Products</h2><p>Table of all products will go here.</p></div>;
}
function UpdateStatus() {
  return <div><h2>Update Status</h2><p>Form to update product status will go here.</p></div>;
}

// Main App component with simple navigation
function App() {
  const [page, setPage] = useState('home');
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [contractAddress, setContractAddress] = useState(''); // Set this after deployment

  // Handle MetaMask connection
  const handleConnect = (prov, sign, address) => {
    setProvider(prov);
    setSigner(sign);
    // Set your deployed contract address here:
    const deployedAddress = contractAddress || 'PASTE_DEPLOYED_CONTRACT_ADDRESS_HERE';
    if (deployedAddress && SupplyChainABI) {
      const c = new ethers.Contract(deployedAddress, SupplyChainABI, sign);
      setContract(c);
    }
  };

  let content;
  switch (page) {
    case 'register':
      content = <RegisterProductForm contract={contract} />;
      break;
    case 'view':
      content = <ViewProductsTable contract={contract} />;
      break;
    case 'update':
      content = <UpdateStatusForm contract={contract} />;
      break;
    default:
      content = <Home />;
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: 20 }}>
      <h1>Supply Chain DApp</h1>
      <MetaMaskConnect onConnect={handleConnect} />
      <nav style={{ marginBottom: 20 }}>
        <button onClick={() => setPage('home')}>Home</button>{' '}
        <button onClick={() => setPage('register')}>Register Product</button>{' '}
        <button onClick={() => setPage('view')}>View Products</button>{' '}
        <button onClick={() => setPage('update')}>Update Status</button>
      </nav>
      {content}
    </div>
  );
}

export default App; 