import { useState, useEffect } from 'react';
import initialMenuData from '../data/menuData';

function Menu() {
  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('midnightos-menu');
    return saved ? JSON.parse(saved) : initialMenuData;
  });

  useEffect(() => {
    localStorage.setItem('midnightos-menu', JSON.stringify(categories));
  }, [categories]);

  const [openCategoryId, setOpenCategoryId] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [isAddingCategory, setIsAddingCategory] = useState(false);

  const openCategory = categories.find((c) => c.id === openCategoryId);

  // ---- Product logic ----
  function startEditing(product) {
    setEditingProduct({ ...product });
    setIsAddingProduct(false);
  }

  function startAdding() {
    setEditingProduct({
      id: `product-${Date.now()}`,
      name: { en: '', fr: '', ar: '' },
      price: 0,
      description: { en: '', fr: '', ar: '' },
      status: 'available',
    });
    setIsAddingProduct(true);
  }

  function cancelEditing() {
    setEditingProduct(null);
    setIsAddingProduct(false);
  }

  function saveEditing() {
    setCategories((prevCategories) =>
      prevCategories.map((category) => {
        if (category.id !== openCategoryId) return category;

        if (isAddingProduct) {
          return {
            ...category,
            products: [...category.products, editingProduct],
          };
        }

        return {
          ...category,
          products: category.products.map((product) =>
            product.id === editingProduct.id ? editingProduct : product
          ),
        };
      })
    );
    setEditingProduct(null);
    setIsAddingProduct(false);
  }

  function deleteProduct(productId) {
    setCategories((prevCategories) =>
      prevCategories.map((category) => {
        if (category.id !== openCategoryId) return category;
        return {
          ...category,
          products: category.products.filter((product) => product.id !== productId),
        };
      })
    );
    setEditingProduct(null);
  }

  function updateField(field, value) {
    setEditingProduct((prev) => ({ ...prev, [field]: value }));
  }

  function updateLangField(field, lang, value) {
    setEditingProduct((prev) => ({
      ...prev,
      [field]: { ...prev[field], [lang]: value },
    }));
  }

  // ---- Category logic ----
  function startEditingCategory(category) {
    setEditingCategory({ ...category });
    setIsAddingCategory(false);
  }

  function startAddingCategory() {
    setEditingCategory({
      id: `category-${Date.now()}`,
      name: { en: '', fr: '', ar: '' },
      published: false,
      products: [],
    });
    setIsAddingCategory(true);
  }

  function cancelEditingCategory() {
    setEditingCategory(null);
    setIsAddingCategory(false);
  }

  function saveEditingCategory() {
    if (isAddingCategory) {
      setCategories((prev) => [...prev, editingCategory]);
    } else {
      setCategories((prev) =>
        prev.map((c) => (c.id === editingCategory.id ? editingCategory : c))
      );
    }
    setEditingCategory(null);
    setIsAddingCategory(false);
  }

  function deleteCategory(categoryId) {
    setCategories((prev) => prev.filter((c) => c.id !== categoryId));
    setEditingCategory(null);
  }

  function updateCategoryField(field, value) {
    setEditingCategory((prev) => ({ ...prev, [field]: value }));
  }

  function updateCategoryLangField(lang, value) {
    setEditingCategory((prev) => ({
      ...prev,
      name: { ...prev.name, [lang]: value },
    }));
  }

  // ---- Category detail view (inside a category, showing products) ----
  if (openCategory) {
    return (
      <div className="page">
        <button className="back-button" onClick={() => setOpenCategoryId(null)}>
          ← Back to Menu
        </button>
        <div className="page-header-row">
          <div>
            <h1>{openCategory.name.en}</h1>
            <p>{openCategory.products.length} product(s)</p>
          </div>
          <button className="btn-primary" onClick={startAdding}>
            + Add Product
          </button>
        </div>

        <div className="product-list">
          {openCategory.products.map((product) => (
            <div key={product.id} className="product-card" onClick={() => startEditing(product)}>
              <div className="product-info">
                <h3>{product.name.en}</h3>
                <p>{product.description.en}</p>
              </div>
              <div className="product-meta">
                <span className="product-price">{product.price} TND</span>
                <span className={`status-badge status-${product.status}`}>
                  {product.status === 'available' && 'Available'}
                  {product.status === 'soldout' && 'Sold Out'}
                  {product.status === 'comingsoon' && 'Coming Soon'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {editingProduct && (
          <div className="modal-overlay" onClick={cancelEditing}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h2>{isAddingProduct ? 'Add Product' : 'Edit Product'}</h2>

              <label>Name (English)</label>
              <input
                type="text"
                value={editingProduct.name.en}
                onChange={(e) => updateLangField('name', 'en', e.target.value)}
              />
              <label>Name (French)</label>
              <input
                type="text"
                value={editingProduct.name.fr}
                onChange={(e) => updateLangField('name', 'fr', e.target.value)}
              />
              <label>Name (Arabic)</label>
              <input
                type="text"
                value={editingProduct.name.ar}
                onChange={(e) => updateLangField('name', 'ar', e.target.value)}
              />

              <label>Price (TND)</label>
              <input
                type="number"
                step="0.1"
                value={editingProduct.price}
                onChange={(e) => updateField('price', parseFloat(e.target.value) || 0)}
              />

              <label>Description (English)</label>
              <input
                type="text"
                value={editingProduct.description.en}
                onChange={(e) => updateLangField('description', 'en', e.target.value)}
              />
              <label>Description (French)</label>
              <input
                type="text"
                value={editingProduct.description.fr}
                onChange={(e) => updateLangField('description', 'fr', e.target.value)}
              />
              <label>Description (Arabic)</label>
              <input
                type="text"
                value={editingProduct.description.ar}
                onChange={(e) => updateLangField('description', 'ar', e.target.value)}
              />

              <label>Status</label>
              <select
                value={editingProduct.status}
                onChange={(e) => updateField('status', e.target.value)}
              >
                <option value="available">Available</option>
                <option value="soldout">Sold Out</option>
                <option value="comingsoon">Coming Soon</option>
              </select>

              <div className="modal-actions">
                {!isAddingProduct && (
                  <button className="btn-danger" onClick={() => deleteProduct(editingProduct.id)}>
                    Delete
                  </button>
                )}
                <button className="btn-secondary" onClick={cancelEditing}>
                  Cancel
                </button>
                <button className="btn-primary" onClick={saveEditing}>
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ---- Main menu view (list of categories) ----
  return (
    <div className="page">
      <div className="page-header-row">
        <div>
          <h1>Menu</h1>
          <p>Manage your categories and products.</p>
        </div>
        <button className="btn-primary" onClick={startAddingCategory}>
          + Add Category
        </button>
      </div>

      <div className="category-list">
        {categories.map((category) => (
          <div key={category.id} className="category-card">
            <div className="category-header">
              <h2 onClick={() => setOpenCategoryId(category.id)} className="category-title-link">
                {category.name.en}
              </h2>
              <div className="category-actions">
                <span className={`status-badge ${category.published ? 'published' : 'unpublished'}`}>
                  {category.published ? 'Published' : 'Coming soon'}
                </span>
                <button
                  className="btn-secondary btn-small"
                  onClick={() => startEditingCategory(category)}
                >
                  Edit
                </button>
              </div>
            </div>
            <p onClick={() => setOpenCategoryId(category.id)} className="category-title-link">
              {category.products.length} product(s)
            </p>
          </div>
        ))}
      </div>

      {editingCategory && (
        <div className="modal-overlay" onClick={cancelEditingCategory}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{isAddingCategory ? 'Add Category' : 'Edit Category'}</h2>

            <label>Name (English)</label>
            <input
              type="text"
              value={editingCategory.name.en}
              onChange={(e) => updateCategoryLangField('en', e.target.value)}
            />
            <label>Name (French)</label>
            <input
              type="text"
              value={editingCategory.name.fr}
              onChange={(e) => updateCategoryLangField('fr', e.target.value)}
            />
            <label>Name (Arabic)</label>
            <input
              type="text"
              value={editingCategory.name.ar}
              onChange={(e) => updateCategoryLangField('ar', e.target.value)}
            />

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={editingCategory.published}
                onChange={(e) => updateCategoryField('published', e.target.checked)}
              />
              Published (visible to customers)
            </label>

            <div className="modal-actions">
              {!isAddingCategory && (
                <button className="btn-danger" onClick={() => deleteCategory(editingCategory.id)}>
                  Delete
                </button>
              )}
              <button className="btn-secondary" onClick={cancelEditingCategory}>
                Cancel
              </button>
              <button className="btn-primary" onClick={saveEditingCategory}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Menu;