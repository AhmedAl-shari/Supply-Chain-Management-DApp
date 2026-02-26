import React, { useState } from 'react';

/**
 * UpdateStatusForm component
 * Form to update a product's status on the blockchain.
 * Props:
 *   - contract: ethers.js contract instance
 */
function UpdateStatusForm({ contract }) {
  const [form, setForm] = useState({
    productId: '',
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
      const tx = await contract.updateProductStatus(form.productId, form.status);
      setTxStatus('Transaction sent. Waiting for confirmation...');
      await tx.wait();
      setTxStatus('Product status updated successfully!');
      setForm({ productId: '', status: '' });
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
        <label>New Status:</label><br />
        <input name="status" value={form.status} onChange={handleChange} required />
      </div>
      <button type="submit" style={{ marginTop: 10 }}>Update Status</button>
      {txStatus && <div style={{ color: 'green', marginTop: 8 }}>{txStatus}</div>}
      {error && <div style={{ color: 'red', marginTop: 8 }}>{error}</div>}
    </form>
  );
}

export default UpdateStatusForm; 