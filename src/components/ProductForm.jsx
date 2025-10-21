import { useEffect, useMemo, useState } from 'react';

const initialState = {
  name: '',
  description: '',
  price: '',
  stock: '',
  category: 'General',
  imageUrl: '',
  isActive: true,
};

export default function ProductForm({ onSubmit, onCancel, initialValues, submitting }) {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setValues({
        name: initialValues.name ?? '',
        description: initialValues.description ?? '',
        price: initialValues.price ?? '',
        stock: initialValues.stock ?? '',
        category: initialValues.category ?? 'General',
        imageUrl: initialValues.imageUrl ?? '',
        isActive: initialValues.isActive ?? true,
      });
    }
  }, [initialValues]);

  const rules = useMemo(() => ({
    name: (v) => (!v ? 'Name is required' : v.length > 120 ? 'Max 120 chars' : ''),
    price: (v) => (v === '' || isNaN(Number(v)) || Number(v) < 0 ? 'Price must be a non-negative number' : ''),
    stock: (v) => (v === '' || isNaN(Number(v)) || Number(v) < 0 ? 'Stock must be a non-negative integer' : ''),
    category: (v) => (v && v.length > 60 ? 'Max 60 chars' : ''),
    imageUrl: (v) => (v && !/^https?:\/\//i.test(v) ? 'Must be a valid URL (http/https)' : ''),
  }), []);

  function validateAll(nextValues = values) {
    const e = {};
    Object.entries(rules).forEach(([k, fn]) => {
      const msg = fn(nextValues[k]);
      if (msg) e[k] = msg;
    });
    setErrors(e);
    return e;
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    const next = { ...values, [name]: type === 'checkbox' ? checked : value };
    setValues(next);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const eMap = validateAll();
    if (Object.keys(eMap).length > 0) return;
    const payload = {
      ...values,
      price: Number(values.price),
      stock: Number(values.stock),
    };
    onSubmit?.(payload);
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="grid">
        <label>
          <span>Name *</span>
          <input
            name="name"
            value={values.name}
            onChange={handleChange}
            onBlur={() => validateAll()}
            required
          />
          {errors.name && <small className="error">{errors.name}</small>}
        </label>
        <label>
          <span>Price *</span>
          <input
            name="price"
            type="number"
            step="0.01"
            min="0"
            value={values.price}
            onChange={handleChange}
            onBlur={() => validateAll()}
            required
          />
          {errors.price && <small className="error">{errors.price}</small>}
        </label>
        <label>
          <span>Stock *</span>
          <input
            name="stock"
            type="number"
            min="0"
            value={values.stock}
            onChange={handleChange}
            onBlur={() => validateAll()}
            required
          />
          {errors.stock && <small className="error">{errors.stock}</small>}
        </label>
        <label>
          <span>Category</span>
          <input name="category" value={values.category} onChange={handleChange} onBlur={() => validateAll()} />
          {errors.category && <small className="error">{errors.category}</small>}
        </label>
        <label className="col-span-2">
          <span>Description</span>
          <textarea name="description" value={values.description} onChange={handleChange} rows={3} />
        </label>
        <label className="col-span-2">
          <span>Image URL</span>
          <input name="imageUrl" value={values.imageUrl} onChange={handleChange} onBlur={() => validateAll()} />
          {errors.imageUrl && <small className="error">{errors.imageUrl}</small>}
        </label>
        <label>
          <span>Active</span>
          <input name="isActive" type="checkbox" checked={values.isActive} onChange={handleChange} />
        </label>
      </div>
      <div className="actions">
        <button type="button" className="btn secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
        <button type="submit" className="btn primary" disabled={submitting}>
          {submitting ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  );
}
