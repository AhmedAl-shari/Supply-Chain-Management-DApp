import React, { useEffect, useState } from 'react';

/**
 * ViewProductsTable component
 * Fetches and displays all products from the blockchain in a table.
 * Props:
 *   - contract: ethers.js contract instance
 */
function ViewProductsTable({ contract }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!contract) return;
    setLoading(true);
    setError('');
    contract.getAllProducts()
      .then((result) => {
        setProducts(result);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.reason || err.message || 'Failed to fetch products.');
        setLoading(false);
      });
  }, [contract]);

  if (!contract) return <div>Smart contract not connected.</div>;
  if (loading) return <div>Loading products...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  if (products.length === 0) return <div>No products found.</div>;

  return (
    <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', marginTop: 10 }}>
      <thead>
        <tr>
          <th>Product ID</th>
          <th>Name</th>
          <th>Manufacturer</th>
          <th>Date</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p, idx) => (
          <tr key={idx}>
            <td>{p.productId}</td>
            <td>{p.name}</td>
            <td>{p.manufacturer}</td>
            <td>{p.date}</td>
            <td>{p.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ViewProductsTable; 