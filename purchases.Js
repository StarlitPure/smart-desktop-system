class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

class DuplicateRequestError extends Error {
  constructor(message) {
    super(message);
    this.name = "DuplicateRequestError";
  }
}

class InvalidTransitionError extends Error {
  constructor(message) {
    super(message);
    this.name = "InvalidTransitionError";
  }
}

const ALLOWED_TRANSITIONS = Object.freeze({
  PENDING: new Set(["APPROVED", "REJECTED"]),
  APPROVED: new Set(),
  REJECTED: new Set()
});

const STORAGE_KEYS = Object.freeze({
  PRODUCTS: "sd_wm01_shared_products",
  SUPPLIERS: "sd_wm01_shared_suppliers",
  REQUESTS: "sd_wm01_purchase_requests",
  AUDIT: "sd_wm01_audit_trail"
});

const REAL_LIFE_PRODUCTS = Object.freeze([
  ["Full Cream Milk 2L", "SUP-001", 8, 20],
  ["Low Fat Milk 2L", "SUP-001", 24, 15],
  ["Cheddar Cheese 400g", "SUP-001", 18, 15],
  ["Gouda Cheese 400g", "SUP-001", 14, 15],
  ["Salted Butter 500g", "SUP-001", 22, 15],
  ["Plain Yoghurt 1kg", "SUP-001", 19, 15],
  ["Strawberry Yoghurt 6-Pack", "SUP-001", 25, 15],
  ["White Bread 700g", "SUP-002", 12, 25],
  ["Brown Bread 700g", "SUP-002", 15, 25],
  ["Hot Dog Rolls 6-Pack", "SUP-002", 20, 15],
  ["Cornflakes 500g", "SUP-002", 30, 15],
  ["Rolled Oats 1kg", "SUP-002", 28, 15],
  ["Weet-Bix 450g", "SUP-002", 22, 15],
  ["Muesli Crunchy 750g", "SUP-002", 17, 15],
  ["Instant Maize Porridge 1kg", "SUP-003", 35, 15],
  ["Peanut Butter Smooth 400g", "SUP-003", 26, 15],
  ["Strawberry Jam 450g", "SUP-003", 21, 15],
  ["Apricot Jam 450g", "SUP-003", 19, 15],
  ["Pure Honey 500g", "SUP-003", 16, 15],
  ["Chocolate Hazelnut Spread 400g", "SUP-003", 14, 15],
  ["Super Maize Meal 5kg", "SUP-003", 40, 20],
  ["White Sugar 2.5kg", "SUP-003", 38, 20],
  ["Brown Sugar 2kg", "SUP-003", 29, 15],
  ["Cake Wheat Flour 2.5kg", "SUP-003", 32, 15],
  ["Self-Raising Flour 1kg", "SUP-003", 24, 15],
  ["Long Grain Parboiled Rice 2kg", "SUP-003", 42, 20],
  ["Basmati Rice 2kg", "SUP-003", 21, 15],
  ["Spaghetti Pasta 500g", "SUP-002", 36, 15],
  ["Macaroni Pasta 500g", "SUP-002", 34, 15],
  ["Instant Noodles Chicken 5-Pack", "SUP-002", 45, 20],
  ["Sunflower Cooking Oil 2L", "SUP-003", 5, 15],
  ["Olive Oil Extra Virgin 750ml", "SUP-003", 16, 12],
  ["Tomato Sauce 700ml", "SUP-002", 33, 15],
  ["Tangy Mayonnaise 750g", "SUP-002", 27, 15],
  ["Peri-Peri Sauce 250ml", "SUP-002", 23, 15],
  ["Chutney Fruit 470g", "SUP-002", 25, 15],
  ["Worcestershire Sauce 250ml", "SUP-002", 19, 12],
  ["White Spirit Vinegar 750ml", "SUP-003", 30, 15],
  ["Fine Table Salt 1kg", "SUP-003", 44, 15],
  ["Black Pepper Ground 100g", "SUP-003", 22, 12],
  ["Baked Beans in Tomato Sauce 410g", "SUP-002", 48, 20],
  ["Pilchards in Tomato Sauce 400g", "SUP-002", 41, 20],
  ["Shredded Tuna in Water 170g", "SUP-002", 35, 15],
  ["Whole Kernel Sweetcorn 410g", "SUP-002", 29, 15],
  ["Chopped Peeled Tomatoes 400g", "SUP-002", 37, 15],
  ["Chickpeas in Brine 400g", "SUP-002", 24, 15],
  ["Butter Beans 410g", "SUP-002", 26, 15],
  ["Peach Slices in Syrup 410g", "SUP-002", 20, 15],
  ["Cream of Mushroom Soup Can 400g", "SUP-002", 18, 15],
  ["Beef Gravy Powder 250g", "SUP-003", 25, 15],
  ["Rooibos Tea Bags 80s", "SUP-001", 39, 15],
  ["Ceylon Black Tea Bags 100s", "SUP-001", 31, 15],
  ["Instant Coffee Granules 200g", "SUP-001", 27, 15],
  ["Hot Chocolate Powder 500g", "SUP-001", 20, 15],
  ["Orange Fruit Juice 1L", "SUP-001", 34, 15],
  ["Apple Fruit Juice 1L", "SUP-001", 30, 15],
  ["Cola Soft Drink 2L", "SUP-001", 50, 20],
  ["Lemonade Soft Drink 2L", "SUP-001", 42, 20],
  ["Still Mineral Water 1.5L", "SUP-001", 55, 25],
  ["Sparkling Mineral Water 1.5L", "SUP-001", 38, 20],
  ["Large Free-Range Eggs 18-Pack", "SUP-001", 24, 15],
  ["Potatoes Washed Bag 2kg", "SUP-001", 32, 15],
  ["Brown Onions Bag 1kg", "SUP-001", 35, 15],
  ["Fresh Tomatoes 1kg", "SUP-001", 22, 15],
  ["Carrots Bag 1kg", "SUP-001", 28, 15],
  ["Green Peppers 3-Pack", "SUP-001", 19, 15],
  ["Bananas Bunch 1kg", "SUP-001", 26, 15],
  ["Red Apples Bag 1.5kg", "SUP-001", 30, 15],
  ["Margarine Tub 500g", "SUP-001", 25, 15],
  ["Feta Cheese Herb 200g", "SUP-001", 17, 12],
  ["Frozen Chicken Breasts 1kg", "SUP-001", 23, 15],
  ["Frozen Mixed Vegetables 1kg", "SUP-001", 34, 15],
  ["Frozen Potato Chips 1kg", "SUP-001", 37, 15],
  ["Frozen Fish Fingers 400g", "SUP-001", 21, 15],
  ["Beef Boerewors 500g", "SUP-001", 18, 15],
  ["Streaky Bacon 200g", "SUP-001", 20, 15],
  ["Viennas Smoked 500g", "SUP-001", 24, 15],
  ["Vanilla Ice Cream Tub 2L", "SUP-001", 16, 12],
  ["Frozen Puff Pastry 400g", "SUP-002", 19, 12],
  ["Beef Burger Patties 4-Pack", "SUP-001", 22, 15],
  ["Salted Potato Chips 125g", "SUP-002", 46, 20],
  ["Cheese & Onion Chips 125g", "SUP-002", 43, 20],
  ["Salted Peanuts 250g", "SUP-002", 29, 15],
  ["Marie Biscuits 200g", "SUP-002", 38, 15],
  ["Choc Chip Cookies 200g", "SUP-002", 33, 15],
  ["Cream Crackers 200g", "SUP-002", 27, 15],
  ["Milk Chocolate Slab 80g", "SUP-002", 40, 15],
  ["Dark Chocolate Slab 80g", "SUP-002", 26, 15],
  ["Fruit Pastilles 120g", "SUP-002", 31, 15],
  ["Microwave Popcorn Butter 3-Pack", "SUP-002", 25, 15],
  ["Washing Powder 2kg", "SUP-003", 32, 15],
  ["Liquid Laundry Detergent 1.5L", "SUP-003", 24, 15],
  ["Fabric Softener Lavender 2L", "SUP-003", 28, 15],
  ["Dishwashing Liquid Lemon 750ml", "SUP-003", 41, 15],
  ["All-Purpose Surface Cleaner 750ml", "SUP-003", 30, 15],
  ["Thick Bleach 750ml", "SUP-003", 35, 15],
  ["Toilet Rolls 9-Pack", "SUP-003", 45, 20],
  ["Kitchen Paper Towels 2-Pack", "SUP-003", 33, 15],
  ["Heavy Duty Refuse Bags 20s", "SUP-003", 37, 15],
  ["Kitchen Sponges 3-Pack", "SUP-003", 29, 15],
  ["Fluoride Toothpaste 100ml", "SUP-003", 44, 15],
  ["Medium Bristle Toothbrush", "SUP-003", 36, 15],
  ["Antibacterial Bar Soap 175g", "SUP-003", 50, 20],
  ["Moisturising Body Wash 400ml", "SUP-003", 25, 15],
  ["Everyday Shampoo 400ml", "SUP-003", 27, 15],
  ["Nourishing Conditioner 400ml", "SUP-003", 23, 15],
  ["Roll-On Deodorant 50ml", "SUP-003", 39, 15],
  ["Cocoa Butter Body Lotion 400ml", "SUP-003", 28, 15],
  ["Petroleum Jelly 250ml", "SUP-003", 34, 15],
  ["Facial Tissues Box 100s", "SUP-003", 31, 15],
  ["Baking Powder 200g", "SUP-003", 26, 12],
  ["Instant Dry Yeast 10g", "SUP-003", 42, 15],
  ["Vanilla Essence 100ml", "SUP-003", 20, 12],
  ["Custard Powder 250g", "SUP-003", 24, 12],
  ["Chicken Stock Cubes 12s", "SUP-003", 38, 15],
  ["Beef Stock Cubes 12s", "SUP-003", 35, 15],
  ["Dry Dog Food Pellets 3kg", "SUP-003", 19, 12],
  ["Canned Cat Food 400g", "SUP-003", 27, 15],
  ["Aluminium Foil Roll 10m", "SUP-003", 30, 15],
  ["Cling Wrap Film 30m", "SUP-003", 28, 15]
]);

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k)
  };
}

function resolveBrowserStorage() {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const probe = "__sd_wm01_probe__";
      window.localStorage.setItem(probe, "1");
      window.localStorage.removeItem(probe);
      return window.localStorage;
    }
  } catch (err) {
    // Fallback to memory storage when browser privacy settings block localStorage
  }
  return createMemoryStorage();
}

class PurchaseManager {
  constructor(storage = null) {
    this.fallbackStorage = createMemoryStorage();
    this.storage = storage || resolveBrowserStorage();
  }

  _nowSast() {
    const sastMs = Date.now() + 2 * 60 * 60 * 1000;
    return new Date(sastMs).toISOString().replace("T", " ").replace(/\.\d{3}Z$/, " SAST");
  }

  _readJson(key, fallback = []) {
    try {
      const raw = this.storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      const raw = this.fallbackStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    }
  }

  _writeJson(key, value) {
    const serialized = JSON.stringify(value);
    try {
      this.storage.setItem(key, serialized);
    } catch (err) {
      this.fallbackStorage.setItem(key, serialized);
    }
  }

  ensureSharedRecords() {
    const existingProducts = this._readJson(STORAGE_KEYS.PRODUCTS, null);
    const existingSuppliers = this._readJson(STORAGE_KEYS.SUPPLIERS, null);
    const hasGenericNames =
      Array.isArray(existingProducts) &&
      existingProducts.some((p) => String(p.productName).startsWith("Retail Product "));

    if (existingProducts && !hasGenericNames && existingSuppliers) {
      return;
    }

    const suppliers = [
      { supplierId: "SUP-001", supplierName: "Supplier 1", contactEmail: "supplier1@retail.example.com" },
      { supplierId: "SUP-002", supplierName: "Supplier 2", contactEmail: "supplier2@retail.example.com" },
      { supplierId: "SUP-003", supplierName: "Supplier 3", contactEmail: "supplier3@retail.example.com" }
    ];

    const products = REAL_LIFE_PRODUCTS.map(([productName, supplierId, currentStock, reorderLevel], index) => ({
      productId: `PRD-${String(index + 1).padStart(3, "0")}`,
      productName,
      supplierId,
      currentStock,
      reorderLevel
    }));

    this._writeJson(STORAGE_KEYS.SUPPLIERS, suppliers);
    this._writeJson(STORAGE_KEYS.PRODUCTS, products);
    if (!this._readJson(STORAGE_KEYS.REQUESTS, null)) {
      this._writeJson(STORAGE_KEYS.REQUESTS, []);
    }
    if (!this._readJson(STORAGE_KEYS.AUDIT, null)) {
      this._writeJson(STORAGE_KEYS.AUDIT, []);
    }
  }

  resetAllData() {
    Object.values(STORAGE_KEYS).forEach((key) => {
      try {
        this.storage.removeItem(key);
      } catch (err) {
        this.fallbackStorage.removeItem(key);
      }
    });
    this.ensureSharedRecords();
  }

  getSharedProducts() {
    this.ensureSharedRecords();
    return this._readJson(STORAGE_KEYS.PRODUCTS, []);
  }

  getSharedSuppliers() {
    this.ensureSharedRecords();
    return this._readJson(STORAGE_KEYS.SUPPLIERS, []);
  }

  getRequests() {
    return this._readJson(STORAGE_KEYS.REQUESTS, []);
  }

  getRequestById(requestId) {
    const req = this.getRequests().find((r) => r.requestId === requestId);
    if (!req) {
      throw new ValidationError(`Purchase request not found: ${requestId}`);
    }
    return { ...req };
  }

  getAuditLogs() {
    return this._readJson(STORAGE_KEYS.AUDIT, []);
  }

  _logAudit(requestId, action, fromStatus, toStatus, actor, notes) {
    const logs = this.getAuditLogs();
    logs.push({
      auditId: logs.length + 1,
      requestId,
      action,
      fromStatus,
      toStatus,
      actor,
      notes,
      timestamp: this._nowSast()
    });
    this._writeJson(STORAGE_KEYS.AUDIT, logs);
  }

  createPendingRequest(productId, quantity, requestedBy, supplierIdOverride = null) {
    this.ensureSharedRecords();

    const products = this.getSharedProducts();
    const product = products.find((p) => p.productId === productId);
    if (!product) {
      throw new ValidationError(`Invalid product selected: '${productId}' does not exist in shared records.`);
    }

    const chosenSupplierId = supplierIdOverride || product.supplierId;
    const supplier = this.getSharedSuppliers().find((s) => s.supplierId === chosenSupplierId);
    if (!supplier) {
      throw new ValidationError("Assigned supplier must be Supplier 1, Supplier 2, or Supplier 3.");
    }

    if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity <= 0) {
      throw new ValidationError("Order quantity must be a positive whole integer greater than zero.");
    }

    if (!requestedBy || !requestedBy.trim()) {
      throw new ValidationError("Requester identifier is required.");
    }

    const requests = this.getRequests();
    const openDuplicate = requests.find(
      (r) => r.productId === productId && r.status === "PENDING"
    );
    if (openDuplicate) {
      throw new DuplicateRequestError(
        `Duplicate blocked: ${openDuplicate.requestId} is already PENDING for ${productId}.`
      );
    }

    const requestId = `PR-${String(requests.length + 1).padStart(3, "0")}`;
    const now = this._nowSast();
    const newRequest = {
      requestId,
      poNumber: null,
      productId: product.productId,
      supplierId: supplier.supplierId,
      quantity,
      status: "PENDING",
      requestedBy: requestedBy.trim(),
      reviewedBy: null,
      rejectionReason: null,
      createdAt: now,
      updatedAt: now
    };

    requests.push(newRequest);
    this._writeJson(STORAGE_KEYS.REQUESTS, requests);
    this._logAudit(
      requestId,
      "CREATE_PENDING",
      null,
      "PENDING",
      requestedBy.trim(),
      `Created PENDING request for ${product.productId} — ${product.productName} with ${supplier.supplierName} (qty=${quantity}; currentStock=${product.currentStock}).`
    );

    return { ...newRequest };
  }

  _transitionStatus(requestId, targetStatus, actor, action, notes, extraFields = {}) {
    const requests = this.getRequests();
    const index = requests.findIndex((r) => r.requestId === requestId);
    if (index === -1) {
      throw new ValidationError(`Purchase request not found: ${requestId}`);
    }

    const current = requests[index];
    const allowedTargets = ALLOWED_TRANSITIONS[current.status] || new Set();
    if (!allowedTargets.has(targetStatus)) {
      throw new InvalidTransitionError(
        `Blocked transition: ${requestId} is '${current.status}' and cannot transition to '${targetStatus}'.`
      );
    }

    const updated = {
      ...current,
      ...extraFields,
      status: targetStatus,
      updatedAt: this._nowSast()
    };
    requests[index] = updated;
    this._writeJson(STORAGE_KEYS.REQUESTS, requests);
    this._logAudit(requestId, action, current.status, targetStatus, actor, notes);

    return { ...updated };
  }

  approveRequest(requestId, managerId) {
    if (!managerId || !managerId.trim()) {
      throw new ValidationError("Manager ID is required to approve a request.");
    }
    const requests = this.getRequests();
    const approvedCount = requests.filter((r) => r.poNumber !== null).length;
    const poNumber = `PO-2026-${String(approvedCount + 1).padStart(4, "0")}`;

    return this._transitionStatus(
      requestId,
      "APPROVED",
      managerId.trim(),
      "APPROVE_REQUEST",
      `Approved by ${managerId.trim()} (${poNumber}). Product stock remains unchanged until delivery.`,
      { poNumber, reviewedBy: managerId.trim() }
    );
  }

  rejectRequest(requestId, managerId, reason) {
    if (!managerId || !managerId.trim()) {
      throw new ValidationError("Manager ID is required to reject a request.");
    }
    if (!reason || !reason.trim()) {
      throw new ValidationError("A rejection reason is required.");
    }

    return this._transitionStatus(
      requestId,
      "REJECTED",
      managerId.trim(),
      "REJECT_REQUEST",
      `Rejected by ${managerId.trim()}: ${reason.trim()}`,
      { reviewedBy: managerId.trim(), rejectionReason: reason.trim() }
    );
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    PurchaseManager,
    ValidationError,
    DuplicateRequestError,
    InvalidTransitionError,
    ALLOWED_TRANSITIONS
  };
} else if (typeof window !== "undefined") {
  window.PurchaseManager = PurchaseManager;
}