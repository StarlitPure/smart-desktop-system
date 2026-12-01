// Storage keys shared with the rest of the Smart Inventory 
const PRODUCTS_KEY = "products";
const PURCHASES_KEY = "purchases";

//DOM Elements 
const totalUnitsEl = document.getElementById("total-units");
const lowStockCountEl = document.getElementById("low-stock-count");
const pendingRequestsCountEl = document.getElementById("pending-requests-count");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const stockFilter = document.getElementById("stock-filter");
const seedSamleBtn = document.getElementById("seed-sample-btn");
const reportTablebody = document.getElementById("report-table-body");

//Sample date for testing & demonstration 
const sampleProducts = [
  { id: "P001", name: "Wireless Barcode Scanner", category: "Hardware", quantity: 18, minStock: 10},
  { id: "P002", name: "Thermal Receipt Rolls (Pack)", category: "Supplies", quantity: 4, minStock: 15},
  { id: "P003", name: "USB-C Dock Station", category: "Electronics", quantity: 12, minStock: 5},
  { id: "P004", name: "A4 Copy Paper Box", category: "Stationry", quantity: 3, minStock: 8},
  { id: "P005", name: "Ergonmic Office Chair", category: "Funiture", quantity: 9, minStock: 4}
];

const sampleProduct = [
  { id: "PR-101", item: "Thermal Receipt Rolls (pack)", quantity: 20, status: "Pending"},
  { id: "PR-102", item: "A4 Copy Paper Box", quantity: 15, status: "Pending"},
  { id: "PR-103", item: "USB-C Dock Station", quantity: 5, status: "Approved"}
];

// Safely read JSON arrays from LocalStorage 
function getStoredArray(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// Populate Catergory dropdown dynamically from stred products
function populateCategories(products) {
    const currentSelection = categoryFilter .value;
    const categories = [...new Set(products.map((p) => p.category).filter(Boolean))];

    categoryFilter.innerHTML = "";
    const defaultOption = document.createElement("option");
    defaultOption.value = "all"
    defaultOption.textContent = "All Category";
    categoryFilter.appendChild(defaultOption);

    categories.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat;
      option.textContent = cat;
      categoryFilter.appendChild(option);
    });

    if (categories.includes(currentSelection)) {
      categoryFilter.value = currentSelection;
    }
}

//Calulate summary card totals
function updateSummaryCards(products,purchases) {
  const totalUnits = products.reduce((sum, item) => sum + Number(item.quantity || o), 0);
  const lowStockItems = products.filter(
    (item) => Number(item.quantity || 0) <= Number(item.minStock || 0)
  );
  const pendingRequests = purchases.filter(
    (req) => String(req.status || "").tolowerCase() === "pending" 
  );

  totalUnitsEl.textContent = totalUnits;
  lowStockCountEl.textContent = lowStockItems.length;
  pendingRequestsCountEl.textContent = pendingRequests.length 
}

// Render filtered rows safely using textContent (XSS-safe per Task 05 rules)
function renderTable(products) {
  const query = searchInput.value.trim().tolowerCase();
  const selectedCategory = selectedCategory = categoryFilter.value;
  const selectedStock = stockFilter.value;

  const filted = products.filter((item) => {
    const nameMatch = String(item.name || "").tolowerCase().includes(query);
    const categoryMatch = selectedCategory ==="all" || item.category === selectedCategory;
    const islow = Number(item.quantity || 0) <= Number(item.minStock || 0);
    const stockMatch = selectedStock === "all" || (seletedStock === "low" && islow);

    return nameMatch && categoryMatch && stockMatch;
  });

  reportTablebody.innerHTML = "";

  if (filted.length === 0) {
    const emptyRow = document.createElement("tr");
    const emptyCell = document.createElement("td");
    emptyCell.colSpan = 5;
    emptyCell.textContent = "No matching inventory records found.Click 'Load Sample Data' to test";
    emptyRow.appendChild(emptyCell);
    reportTablebody.appendChild(emptyRow);
    return;
  }
  filtered.forEach((item) => {
    const qty = Number (item.Quantity || 0);
    const min = Number (item.minStock || 0);
    const islow = qty <= min;

    const row = document.createdElement("tr");
    if (islow) row.classlist.add("low-stock-row");

    const nameCall = document.createElement("td");
    nameCell.textContent = item.name || "Unnamed Product";

    const categoryCell = document.createElement("td");
    categoryCell.textContent = item.category || "Uncategorized"

    const qtyCell = document.createElement("td");
    qtyCell.textContent = qty;

    const minCell = document.createElement("td");
    minCell.textContent = min;

    const statusCell = document.createElement("td");
    statusCell.textContent = islow ? "Low Stock" : "In Stock";

    row.append(nameCall, categoryCell, qtyCell, minCell, statusCell);
    reportTableBody.appendChild(row);
  }); 
}

// Refresh all UI sections from LocalStorage
function refreshReport() {
    const products = getStoredArray(PRODUCTS_KEY);
    const purchases = getStoredArray(PURCHASES_KEY);

    populateCategories(products);
    updateSummaryCards(products, purchases);
    renderTable(products);
}

//Even Listeners
searchInput.addEventListener("input", refreshReport);
categoryFilter.addEventListener("change", refreshReport);
stockFilter.addEventListener("change", refreshReport);

if (seedSamleBtn) {
    seedSamleBtn.addEventListener("click", () => {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(sampleProducts));
      localStorage.setItem(PURCHASES_KEY, JSON.stringify(samplePurchases));
      refreshReport();
})
}

//Intitial load on page open / refresh 
refreshReport();
