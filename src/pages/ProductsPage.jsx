import { useEffect, useMemo, useState } from 'react';
import { productsApi } from '../api/products';
import ProductForm from '../components/ProductForm.jsx';

export default function ProductsPage() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const query = useMemo(() => ({ page, limit, search, sortBy, order }), [page, limit, search, sortBy, order]);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const res = await productsApi.list(query);
      setItems(res.items);
      setTotalPages(res.totalPages || 1);
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.page, query.limit, query.search, query.sortBy, query.order]);

  function onCreateClick() {
    setEditing(null);
    setShowForm(true);
  }

  function onEditClick(item) {
    setEditing(item);
    setShowForm(true);
  }

  async function onDeleteClick(id) {
    if (!confirm('Delete this product?')) return;
    try {
      await productsApi.remove(id);
      await load();
    } catch (e) {
      alert(e?.response?.data?.message || 'Delete failed');
    }
  }

  async function handleSubmit(payload) {
    setSubmitting(true);
    try {
      if (editing) {
        await productsApi.update(editing._id, payload);
      } else {
        await productsApi.create(payload);
      }
      setShowForm(false);
      setEditing(null);
      await load();
    } catch (e) {
      alert(e?.response?.data?.message || 'Save failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="products-page">
      <section className="toolbar">
        <div className="left">
          <input
            placeholder="Search by name..."
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
          />
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="createdAt">Created</option>
            <option value="name">Name</option>
            <option value="price">Price</option>
          </select>
          <select value={order} onChange={(e) => setOrder(e.target.value)}>
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>
        </div>
        <div className="right">
          <button className="btn primary" onClick={onCreateClick}>+ New Product</button>
        </div>
      </section>

      {showForm && (
        <section className="panel">
          <h2>{editing ? 'Edit Product' : 'Create Product'}</h2>
          <ProductForm
            initialValues={editing}
            submitting={submitting}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditing(null);
            }}
          />
        </section>
      )}

      <section className="panel">
        <div className="panel-header">
          <h2>Products</h2>
          <div className="spacer" />
          <label>
            Per page
            <select value={limit} onChange={(e) => { setPage(1); setLimit(Number(e.target.value)); }}>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </label>
        </div>

        {error && <div className="error-box">{error}</div>}
        {loading ? (
          <div>Loading...</div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 && (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center' }}>No products</td>
                  </tr>
                )}
                {items.map((it) => (
                  <tr key={it._id}>
                    <td>
                      <div className="cell-name">
                        {it.imageUrl ? <img src={it.imageUrl} alt="" /> : null}
                        <div>
                          <div className="title">{it.name}</div>
                          <div className="muted">{it.description}</div>
                        </div>
                      </div>
                    </td>
                    <td>${Number(it.price).toFixed(2)}</td>
                    <td>{it.stock}</td>
                    <td>{it.category}</td>
                    <td>{it.isActive ? 'Active' : 'Inactive'}</td>
                    <td>
                      <button className="btn" onClick={() => onEditClick(it)}>Edit</button>
                      <button className="btn danger" onClick={() => onDeleteClick(it._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="pagination">
          <button className="btn" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Prev</button>
          <span>Page {page} / {totalPages}</span>
          <button className="btn" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
        </div>
      </section>
    </div>
  );
}
