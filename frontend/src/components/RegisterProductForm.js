import React, { useState } from 'react';
import { ethers } from 'ethers';

/**
 * RegisterProductForm component
 * Form to register a new product on the blockchain.
 * Props:
 *   - contract: ethers.js contract instance
 */
function RegisterProductForm({ contract }) {
  const [form, setForm] = useState({
    productId: '',
    name: '',
    manufacturer: '',
    date: '',
    status: ''
  });
  const [txStatus, setTxStatus] = useState('');
  const [error, setError] = useState('');

  // Handle form input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setTxStatus('');
    setError('');
    if (!contract) {
      setError('Smart contract not connected.');
      return;
    }
    try {
      const tx = await contract.registerProduct(
        form.productId,
        form.name,
        form.manufacturer,
        form.date,
        form.status
      );
      setTxStatus('Transaction sent. Waiting for confirmation...');
      await tx.wait();
      setTxStatus('Product registered successfully!');
      setForm({ productId: '', name: '', manufacturer: '', date: '', status: '' });
    } catch (err) {
      setError(err.reason || err.message || 'Transaction failed.');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
      <div>
        <label>Product ID:</label><br />
        <input name="productId" value={form.productId} onChange={handleChange} required />
      </div>
      <div>
        <label>Name:</label><br />
        <input name="name" value={form.name} onChange={handleChange} required />
      </div>
      <div>
        <label>Manufacturer:</label><br />
        <input name="manufacturer" value={form.manufacturer} onChange={handleChange} required />
      </div>
      <div>
        <label>Date:</label><br />
        <input name="date" value={form.date} onChange={handleChange} required placeholder="YYYY-MM-DD" />
      </div>
      <div>
        <label>Status:</label><br />
        <input name="status" value={form.status} onChange={handleChange} required />
      </div>
      <button type="submit" style={{ marginTop: 10 }}>Register Product</button>
      {txStatus && <div style={{ color: 'green', marginTop: 8 }}>{txStatus}</div>}
      {error && <div style={{ color: 'red', marginTop: 8 }}>{error}</div>}
    </form>
  );
}

export default RegisterProductForm; 