const STORAGE_KEY = 'products';

const form = document.getElementById('product-form');
const editIndexInput = document.getElementById('edit-index');
const skuInput = document.getElementById('sku');
const nameInput = document.getElementById('name');
const quantityInput = document.getElementById('quantity');
const reorderInput = document.getElementById('reorder-level');
const supplierInput = document.getElementById('supplier');
const errorDisplay = document.getElementById('form-error');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const searchBox = document.getElementById('search-box');
const tbody = document.getElementById('products-tbody');

function getProducts() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function saveProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function renderTable(filterText = '') {
  const products = getProducts();
  const query = filterText.trim().toLowerCase();
  tbody.innerHTML = '';

  products.forEach((product, index) => {
    const matches =
      product.sku.toLowerCase().includes(query) ||
      product.name.toLowerCase().includes(query) ||
      product.supplier.toLowerCase().includes(query);

    if (!matches) return;

    const tr = document.createElement('tr');
    const isLow = product.quantity <= product.reorderLevel;

    const fields = [
      product.sku,
      product.name,
      product.quantity,
      product.reorderLevel,
      product.supplier
    ];

    fields.forEach((val) => {
      const td = document.createElement('td');
      td.textContent = val;
      tr.appendChild(td);
    });

    // Status cell
    const statusTd = document.createElement('td');
    statusTd.textContent = isLow ? 'Low Stock' : 'In Stock';
    statusTd.className = isLow ? 'badge-low' : 'badge-ok';
    tr.appendChild(statusTd);

    // Edit action button
    const actionTd = document.createElement('td');
    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.textContent = 'Edit';
    editBtn.className = 'btn-secondary';
    editBtn.addEventListener('click', () => loadProductForEdit(index));
    actionTd.appendChild(editBtn);
    tr.appendChild(actionTd);

    tbody.appendChild(tr);
  });
}

function loadProductForEdit(index) {
  const products = getProducts();
  const product = products[index];
  if (!product) return;

  editIndexInput.value = index;
  skuInput.value = product.sku;
  nameInput.value = product.name;
  quantityInput.value = product.quantity;
  reorderInput.value = product.reorderLevel;
  supplierInput.value = product.supplier;

  submitBtn.textContent = 'Update Product';
  cancelBtn.hidden = false;
  errorDisplay.textContent = '';
}

function resetForm() {
  form.reset();
  editIndexInput.value = '-1';
  submitBtn.textContent = 'Save Product';
  cancelBtn.hidden = true;
  errorDisplay.textContent = '';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  errorDisplay.textContent = '';

  const sku = skuInput.value.trim();
  const name = nameInput.value.trim();
  const quantity = Number(quantityInput.value);
  const reorderLevel = Number(reorderInput.value);
  const supplier = supplierInput.value.trim();
  const editIndex = Number(editIndexInput.value);

  // Validate required text fields
  if (!sku || !name || !supplier) {
    errorDisplay.textContent = 'Error: SKU, Product Name, and Supplier cannot be blank.';
    return;
  }

  // Validate non-negative quantities
  if (Number.isNaN(quantity) || quantity < 0 || Number.isNaN(reorderLevel) || reorderLevel < 0) {
    errorDisplay.textContent = 'Error: Quantity and Reorder Level must be 0 or greater.';
    return;
  }

  const products = getProducts();

  // Validate unique SKU (case-insensitive, excluding the item currently being edited)
  const isDuplicate = products.some(
    (p, idx) => p.sku.toLowerCase() === sku.toLowerCase() && idx !== editIndex
  );

  if (isDuplicate) {
    errorDisplay.textContent = `Error: SKU "${sku}" already exists.`;
    return;
  }

  const record = { sku, name, quantity, reorderLevel, supplier };

  if (editIndex >= 0) {
    products[editIndex] = record;
  } else {
    products.push(record);
  }

  saveProducts(products);
  resetForm();
  renderTable(searchBox.value);
});

cancelBtn.addEventListener('click', resetForm);
searchBox.addEventListener('input', (e) => renderTable(e.target.value));

renderTable();
