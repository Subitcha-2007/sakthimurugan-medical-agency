import {
  categoriesData,
  medicinesData,
  deliveryAreasData,
  pincodesData,
  initialOrdersData,
  initialInvoicesData,
  initialApplicationsData,
} from './mockData.js';

// Pre-seeded standard accounts
const INITIAL_USERS = [
  {
    _id: 'usr_admin_1',
    name: 'S. Murugesan (Managing Director)',
    email: 'admin@sakthimurugan.com',
    password: 'Admin@123',
    phone: '9994446994',
    role: 'admin',
    accountStatus: 'approved',
    businessDetails: {
      shopName: 'SAKTHI MURUGAN MEDICAL AGENCY',
      businessType: 'Wholesale Distributor',
      drugLicenseNumber: 'TN-ERD-20B-00129 & 21B-00130',
      gstin: '33AAACS1234M1Z8',
      ownerName: 'S. Murugesan',
    },
    themePreference: 'light',
  },
  {
    _id: 'usr_staff_1',
    name: 'R. Velumani (Warehouse & Cold-Chain Lead)',
    email: 'staff@sakthimurugan.com',
    password: 'Staff@123',
    phone: '9865730150',
    role: 'staff',
    accountStatus: 'approved',
    businessDetails: {
      shopName: 'SAKTHI MURUGAN MEDICAL AGENCY Logistics Hub',
      businessType: 'Wholesale Distributor',
      ownerName: 'R. Velumani',
    },
    themePreference: 'light',
  },
  {
    _id: 'usr_client_1',
    name: 'Dr. K. Arumugam (Chief Pharmacist)',
    email: 'client@muruganpharmacy.com',
    password: 'Client@123',
    phone: '9443210987',
    role: 'client',
    accountStatus: 'approved',
    businessDetails: {
      shopName: 'Murugan Super Speciality Pharmacy',
      businessType: 'Pharmacy / Medical Shop',
      drugLicenseNumber: 'TN/ERD/20B/88219 & 21B/88220',
      gstin: '33AAACM5542G1ZP',
      ownerName: 'Dr. K. Arumugam',
      creditLimit: 150000,
      currentBalance: 32600,
      availableCredit: 117400,
    },
    addresses: [
      {
        addressLine: '142, Perundurai Main Road, Opp Government Hospital',
        landmark: 'Opposite GH Gate 2',
        city: 'Erode',
        district: 'Erode',
        state: 'Tamil Nadu',
        pincode: '638009',
        phone: '9443210987',
        isDefault: true,
      },
    ],
    themePreference: 'light',
  },
  {
    _id: 'usr_client_2',
    name: 'V. Rajesh Kumar',
    email: 'pending@kaverimedicals.com',
    password: 'Pending@123',
    phone: '9842109876',
    role: 'client',
    accountStatus: 'pending',
    businessDetails: {
      shopName: 'Kaveri Medicals & General Store',
      businessType: 'Pharmacy / Medical Shop',
      drugLicenseNumber: 'TN/KRR/20B/99014',
      gstin: '33AABCK8890K1ZW',
      ownerName: 'V. Rajesh Kumar',
      creditLimit: 0,
    },
    addresses: [
      {
        addressLine: '28, Jawahar Bazaar Main Road',
        landmark: 'Near Bus Stand',
        city: 'Karur',
        district: 'Karur',
        state: 'Tamil Nadu',
        pincode: '639001',
        phone: '9842109876',
        isDefault: true,
      },
    ],
    themePreference: 'light',
  },
  {
    _id: 'usr_client_3',
    name: 'S. Manohar',
    email: 'rejected@apexclinic.com',
    password: 'Rejected@123',
    phone: '9789012345',
    role: 'client',
    accountStatus: 'rejected',
    rejectionReason: 'Invalid / expired Form 20B wholesale drug license copy attached. Re-application required.',
    businessDetails: {
      shopName: 'Apex Health Dispensary',
      businessType: 'Hospital / Clinic',
      drugLicenseNumber: 'TN/SLM/20B/EXPIRED',
      gstin: '',
      ownerName: 'S. Manohar',
    },
    addresses: [
      {
        addressLine: '77, Fairlands 4th Cross',
        city: 'Salem',
        district: 'Salem',
        state: 'Tamil Nadu',
        pincode: '636004',
        phone: '9789012345',
        isDefault: true,
      },
    ],
    themePreference: 'light',
  },
];

// Helpers to initialize or read localStorage state safely
const safeRead = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return JSON.parse(JSON.stringify(fallback));
    }
    return JSON.parse(raw);
  } catch (e) {
    return JSON.parse(JSON.stringify(fallback));
  }
};

const safeSave = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // ignore storage quota errors
  }
};

const getStoredUsers = () => safeRead('smm_users_v2', INITIAL_USERS);
const saveStoredUsers = (users) => safeSave('smm_users_v2', users);

const getStoredMedicines = () => safeRead('smm_medicines_v2', medicinesData);
const saveStoredMedicines = (meds) => safeSave('smm_medicines_v2', meds);

const getStoredOrders = () => safeRead('smm_orders_v2', initialOrdersData);
const saveStoredOrders = (orders) => safeSave('smm_orders_v2', orders);

const getStoredInvoices = () => safeRead('smm_invoices_v2', initialInvoicesData);
const saveStoredInvoices = (invoices) => safeSave('smm_invoices_v2', invoices);

const getStoredApplications = () => safeRead('smm_applications_v2', initialApplicationsData);
const saveStoredApplications = (apps) => safeSave('smm_applications_v2', apps);

const getStoredPincodes = () => safeRead('smm_pincodes_v2', pincodesData);
const saveStoredPincodes = (pins) => safeSave('smm_pincodes_v2', pins);

const getCurrentUserFromStorage = () => {
  try {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
};

const buildCartObject = (items) => {
  const normalized = items.map((item) => {
    const med = item.medicine || {};
    const unitPrice = Number(item.unitPrice ?? med.wholesalePrice ?? 0);
    const gstRate = Number(item.gstRate ?? med.gstRate ?? 12);
    const qty = Number(item.quantity || 1);
    const subtotal = +(unitPrice * qty).toFixed(2);
    const gstAmount = +(subtotal * (gstRate / 100)).toFixed(2);
    const total = +(subtotal + gstAmount).toFixed(2);
    return {
      ...item,
      unitPrice,
      gstRate,
      quantity: qty,
      subtotal,
      gstAmount,
      total,
    };
  });

  const subtotal = +normalized.reduce((sum, i) => sum + i.subtotal, 0).toFixed(2);
  const gstTotal = +normalized.reduce((sum, i) => sum + i.gstAmount, 0).toFixed(2);
  const grandTotal = +(subtotal + gstTotal).toFixed(2);

  return {
    items: normalized,
    subtotal,
    gstTotal,
    grandTotal,
  };
};

// Mock Backend Dispatcher
export const handleMockRequest = async (config) => {
  const method = (config.method || 'get').toLowerCase();
  const rawUrl = (config.url || '').replace(/^\/api/, '');
  const [cleanPath, queryString = ''] = rawUrl.split('?');
  const path = cleanPath || '/';
  const urlParams = new URLSearchParams(queryString);

  // Merge URL search params with axios config.params
  const query = {};
  for (const [k, v] of urlParams.entries()) {
    query[k] = v;
  }
  if (config.params && typeof config.params === 'object') {
    Object.assign(query, config.params);
  }

  let data = {};
  if (config.data) {
    data = typeof config.data === 'string' ? JSON.parse(config.data || '{}') : config.data;
  }

  // 1. Health check
  if (path === '/health' || path === '/') {
    return {
      status: 200,
      data: {
        status: 'online',
        mode: 'static-edge-ready',
        service: 'SAKTHI MURUGAN MEDICAL AGENCY B2B Wholesale API',
        location: '50, 1st Floor, Kamaraj Street, Erode, Tamil Nadu',
        phone: ['9994446994', '9865730150'],
        timestamp: new Date().toISOString(),
      },
    };
  }

  // 2. Auth: Login
  if (path === '/auth/login' && method === 'post') {
    const users = getStoredUsers();
    const emailInput = (data.email || '').toLowerCase().trim();
    const passwordInput = data.password || '';

    if (!emailInput || !passwordInput) {
      return {
        status: 400,
        data: { success: false, message: 'Please provide email and password' },
      };
    }

    const found = users.find((u) => u.email.toLowerCase() === emailInput);
    if (!found || found.password !== passwordInput) {
      return {
        status: 401,
        data: { success: false, message: 'Invalid email or password' },
      };
    }

    if (found.role === 'client') {
      if (found.accountStatus === 'pending') {
        return {
          status: 403,
          data: {
            success: false,
            accountStatus: 'pending',
            message:
              'Your business account is awaiting admin approval. Please wait while SAKTHI MURUGAN MEDICAL AGENCY verifies your drug license & business credentials.',
          },
        };
      }
      if (found.accountStatus === 'rejected') {
        return {
          status: 403,
          data: {
            success: false,
            accountStatus: 'rejected',
            message: `Your business account application was not approved. ${
              found.rejectionReason ? 'Reason: ' + found.rejectionReason : 'Please contact 9994446994 for assistance.'
            }`,
          },
        };
      }
    }

    const token = 'mock_jwt_' + found._id + '_' + Date.now();
    return {
      status: 200,
      data: {
        success: true,
        token,
        user: {
          ...found,
          id: found._id,
        },
        message: 'Successfully authenticated to SAKTHI MURUGAN MEDICAL AGENCY Wholesale Hub',
      },
    };
  }

  // 3. Auth: Register / B2B Application
  if (path === '/auth/register' && method === 'post') {
    const users = getStoredUsers();
    const emailInput = (data.email || '').toLowerCase().trim();
    const exists = users.find((u) => u.email.toLowerCase() === emailInput);
    if (exists) {
      return {
        status: 400,
        data: { success: false, message: 'An account with this email address already exists' },
      };
    }

    const newUserId = 'usr_reg_' + Date.now();
    const newUser = {
      _id: newUserId,
      id: newUserId,
      name: data.name || data.ownerName || 'Retailer Partner',
      email: emailInput,
      password: data.password,
      phone: data.phone || '9999999999',
      role: 'client',
      accountStatus: 'pending',
      businessDetails: {
        shopName: data.shopName || data.businessName || 'New Retail Pharmacy',
        businessType: data.businessType || 'Pharmacy / Medical Shop',
        drugLicenseNumber: data.drugLicenseNumber || 'DL-PENDING-VERIFICATION',
        gstin: data.gstin || '',
        ownerName: data.ownerName || data.name,
      },
      addresses: [
        {
          addressLine: data.addressLine || 'Main Road',
          city: data.city || 'Erode',
          district: data.district || 'Erode',
          state: data.state || 'Tamil Nadu',
          pincode: data.pincode || '638001',
          phone: data.phone || '9999999999',
          isDefault: true,
        },
      ],
      themePreference: 'light',
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveStoredUsers(users);

    const apps = getStoredApplications();
    apps.unshift({
      _id: 'app_' + Date.now(),
      applicant: newUserId,
      applicantName: newUser.name,
      businessName: newUser.businessDetails.shopName,
      businessType: newUser.businessDetails.businessType,
      phone: newUser.phone,
      email: newUser.email,
      address: newUser.addresses[0].addressLine,
      city: newUser.addresses[0].city,
      district: newUser.addresses[0].district,
      state: newUser.addresses[0].state,
      pincode: newUser.addresses[0].pincode,
      drugLicenseNumber: newUser.businessDetails.drugLicenseNumber,
      gstin: newUser.businessDetails.gstin,
      status: 'pending',
      createdAt: new Date().toISOString(),
    });
    saveStoredApplications(apps);

    return {
      status: 201,
      data: {
        success: true,
        accountStatus: 'pending',
        message: 'Your registration request has been submitted successfully. Your account is currently awaiting admin approval.',
        user: newUser,
      },
    };
  }

  // 4. Auth: Me & Theme
  if (path === '/auth/me' && method === 'get') {
    const token = localStorage.getItem('token');
    const current = getCurrentUserFromStorage();
    if (!token || !current) {
      return { status: 401, data: { success: false, message: 'Unauthenticated' } };
    }
    return { status: 200, data: { success: true, user: current } };
  }

  if (path === '/auth/theme' && method === 'put') {
    const current = getCurrentUserFromStorage();
    if (current) {
      current.themePreference = data.theme || 'light';
      localStorage.setItem('user', JSON.stringify(current));
    }
    return { status: 200, data: { success: true, themePreference: data.theme || 'light' } };
  }

  // 5. Categories
  if (path === '/categories' && method === 'get') {
    return {
      status: 200,
      data: { success: true, count: categoriesData.length, categories: categoriesData },
    };
  }

  // 6. Medicines Catalog & CRUD
  if (path === '/medicines' && method === 'get') {
    const all = getStoredMedicines();
    const manufacturers = [...new Set(all.map((m) => m.manufacturer).filter(Boolean))].sort();
    const dosageForms = [...new Set(all.map((m) => m.dosageForm).filter(Boolean))].sort();

    let filtered = all.filter((m) => m.isActive !== false);

    if (query.isFeatured === 'true') {
      filtered = filtered.filter((m) => m.isFeatured);
    }

    const search = (query.search || '').toLowerCase().trim();
    if (search) {
      filtered = filtered.filter(
        (m) =>
          m.name.toLowerCase().includes(search) ||
          (m.genericName && m.genericName.toLowerCase().includes(search)) ||
          (m.manufacturer && m.manufacturer.toLowerCase().includes(search)) ||
          (m.batchNumber && m.batchNumber.toLowerCase().includes(search))
      );
    }

    if (query.category && query.category !== 'all') {
      filtered = filtered.filter(
        (m) =>
          m.category === query.category ||
          (m.category && (m.category._id === query.category || m.category.slug === query.category))
      );
    }

    if (query.manufacturer && query.manufacturer !== 'all') {
      filtered = filtered.filter((m) => m.manufacturer === query.manufacturer);
    }

    if (query.dosageForm && query.dosageForm !== 'all') {
      filtered = filtered.filter((m) => m.dosageForm === query.dosageForm);
    }

    if (query.inStockOnly === 'true') {
      filtered = filtered.filter((m) => Number(m.stock) > 0);
    }

    const sortBy = query.sortBy || 'featured';
    if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.wholesalePrice - b.wholesalePrice);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.wholesalePrice - a.wholesalePrice);
    } else {
      filtered.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    const total = filtered.length;
    const limit = Math.max(1, parseInt(query.limit || '12', 10));
    const page = Math.max(1, parseInt(query.page || '1', 10));
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const startIdx = (page - 1) * limit;
    const paginated = filtered.slice(startIdx, startIdx + limit);

    return {
      status: 200,
      data: {
        success: true,
        count: paginated.length,
        total,
        totalPages,
        page,
        medicines: paginated,
        filterOptions: { manufacturers, dosageForms },
      },
    };
  }

  if (path === '/medicines' && method === 'post') {
    const all = getStoredMedicines();
    const cat = categoriesData.find((c) => c._id === data.category || c.slug === data.category) || categoriesData[0];
    const newMed = {
      ...data,
      _id: 'med_' + Date.now(),
      slug: (data.name || 'medicine').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category: { _id: cat._id, name: cat.name, slug: cat.slug },
      wholesalePrice: Number(data.wholesalePrice || 100),
      mrp: Number(data.mrp || 140),
      gstRate: Number(data.gstRate || 12),
      stock: Number(data.stock || 50),
      lowStockThreshold: Number(data.lowStockThreshold || 20),
      image: data.image || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80',
      isActive: true,
      isFeatured: false,
    };
    all.unshift(newMed);
    saveStoredMedicines(all);
    return { status: 201, data: { success: true, message: 'Medicine added successfully', medicine: newMed } };
  }

  if (path.startsWith('/medicines/') && path.endsWith('/stock') && method === 'patch') {
    const id = path.split('/')[2];
    const all = getStoredMedicines();
    const target = all.find((m) => m._id === id);
    if (target) {
      target.stock = Number(data.stock);
      saveStoredMedicines(all);
      return { status: 200, data: { success: true, message: `Stock updated to ${target.stock} units`, medicine: target } };
    }
    return { status: 404, data: { success: false, message: 'Medicine not found' } };
  }

  if (path.startsWith('/medicines/') && method === 'put') {
    const id = path.split('/')[2];
    const all = getStoredMedicines();
    const idx = all.findIndex((m) => m._id === id);
    if (idx !== -1) {
      const cat = categoriesData.find((c) => c._id === data.category || c.slug === data.category) || all[idx].category;
      all[idx] = {
        ...all[idx],
        ...data,
        category: typeof cat === 'object' ? { _id: cat._id, name: cat.name, slug: cat.slug } : all[idx].category,
        wholesalePrice: Number(data.wholesalePrice ?? all[idx].wholesalePrice),
        mrp: Number(data.mrp ?? all[idx].mrp),
        gstRate: Number(data.gstRate ?? all[idx].gstRate),
        stock: Number(data.stock ?? all[idx].stock),
      };
      saveStoredMedicines(all);
      return { status: 200, data: { success: true, message: 'Medicine updated', medicine: all[idx] } };
    }
    return { status: 404, data: { success: false, message: 'Medicine not found' } };
  }

  if (path.startsWith('/medicines/') && method === 'get') {
    const id = path.split('/')[2];
    const all = getStoredMedicines();
    const single = all.find((m) => m._id === id || m.slug === id);
    if (single) {
      const relatedMedicines = all
        .filter((m) => m._id !== single._id && m.category?._id === single.category?._id)
        .slice(0, 4);
      return { status: 200, data: { success: true, medicine: single, relatedMedicines } };
    }
    return { status: 404, data: { success: false, message: 'Medicine not found' } };
  }

  // 7. Delivery Areas & Pincodes
  if (path === '/delivery-areas' && method === 'get') {
    return {
      status: 200,
      data: { success: true, count: deliveryAreasData.length, areas: deliveryAreasData },
    };
  }

  if (path.startsWith('/pincodes/check/') && method === 'get') {
    const code = path.split('/')[3]?.trim();
    const pins = getStoredPincodes();
    const match = pins.find((p) => p.pincode === code && p.isActive !== false);
    if (match) {
      return {
        status: 200,
        data: {
          success: true,
          serviceable: true,
          pincode: match.pincode,
          areaName: match.areaName,
          district: match.district,
          deliveryArea: match.deliveryAreaName,
          estimatedDeliveryDays: match.estimatedDeliveryDays,
          estimatedDeliveryText:
            match.estimatedDeliveryDays === 1
              ? 'Same Day / Next Morning Wholesale Van Dispatch'
              : `${match.estimatedDeliveryDays} Days Express Route`,
          message: `Wholesale van service is active in ${match.areaName}, ${match.district}.`,
        },
      };
    }
    return {
      status: 200,
      data: {
        success: true,
        serviceable: false,
        message: `PIN code ${code} is outside our regular Erode, Karur, Namakkal & Salem route. Call 9994446994 for courier dispatch.`,
      },
    };
  }

  if (path === '/pincodes' && method === 'get') {
    const pins = getStoredPincodes();
    return { status: 200, data: { success: true, count: pins.length, pincodes: pins } };
  }

  if (path === '/pincodes' && method === 'post') {
    const pins = getStoredPincodes();
    const area = deliveryAreasData.find((a) => a._id === data.deliveryArea) || deliveryAreasData[0];
    const newPin = {
      _id: 'pin_' + Date.now(),
      pincode: data.pincode,
      areaName: data.areaName,
      district: data.district || area.district,
      deliveryArea: area._id,
      deliveryAreaName: area.name,
      estimatedDeliveryDays: Number(data.estimatedDeliveryDays || 1),
      isActive: true,
    };
    pins.unshift(newPin);
    saveStoredPincodes(pins);
    return { status: 201, data: { success: true, message: `PIN code ${newPin.pincode} added`, pincode: newPin } };
  }

  // 8. Cart
  if (path === '/cart' && method === 'get') {
    const rawItems = safeRead('smm_cart_v2', []);
    return {
      status: 200,
      data: { success: true, cart: buildCartObject(rawItems) },
    };
  }

  if (path === '/cart/items' && method === 'post') {
    const items = safeRead('smm_cart_v2', []);
    const { medicineId, quantity = 1 } = data;
    const allMeds = getStoredMedicines();
    const med = allMeds.find((m) => m._id === medicineId);

    if (!med) {
      return { status: 404, data: { success: false, message: 'Medicine not found' } };
    }

    const existing = items.find((i) => i.medicine?._id === medicineId || i.medicineId === medicineId);
    if (existing) {
      existing.quantity += Number(quantity);
    } else {
      items.push({
        _id: 'cart_' + Date.now(),
        medicineId,
        medicine: med,
        name: med.name,
        genericName: med.genericName,
        manufacturer: med.manufacturer,
        batchNumber: med.batchNumber,
        unitPrice: med.wholesalePrice,
        mrp: med.mrp,
        gstRate: med.gstRate || 12,
        packSize: med.packSize,
        quantity: Number(quantity),
      });
    }
    const cart = buildCartObject(items);
    safeSave('smm_cart_v2', cart.items);
    return { status: 200, data: { success: true, cart, message: `${med.name} added to wholesale cart!` } };
  }

  if (path.startsWith('/cart/items/') && method === 'put') {
    const itemId = path.split('/')[3];
    const items = safeRead('smm_cart_v2', []);
    const target = items.find((i) => i._id === itemId);
    if (target) {
      target.quantity = Math.max(1, Number(data.quantity || 1));
    }
    const cart = buildCartObject(items);
    safeSave('smm_cart_v2', cart.items);
    return { status: 200, data: { success: true, cart } };
  }

  if (path.startsWith('/cart/items/') && method === 'delete') {
    const itemId = path.split('/')[3];
    const items = safeRead('smm_cart_v2', []).filter((i) => i._id !== itemId);
    const cart = buildCartObject(items);
    safeSave('smm_cart_v2', cart.items);
    return { status: 200, data: { success: true, cart } };
  }

  if (path === '/cart' && method === 'delete') {
    safeSave('smm_cart_v2', []);
    return { status: 200, data: { success: true, cart: buildCartObject([]) } };
  }

  // 9. Orders & Invoices
  if (path === '/orders' && method === 'post') {
    const currentUser = getCurrentUserFromStorage() || INITIAL_USERS[2];
    const cart = buildCartObject(safeRead('smm_cart_v2', []));
    const orders = getStoredOrders();
    const invoices = getStoredInvoices();
    const pins = getStoredPincodes();
    const pinObj = pins.find((p) => p.pincode === data.deliveryAddress?.pincode) || pins[0];

    const orderNum = 4103 + orders.length;
    const orderId = `SMA-2026-${orderNum}`;
    const invoiceNumber = `INV-SMA-26-${orderNum}`;
    const itemsToOrder = cart.items.length > 0 ? cart.items : data.items || [];
    const orderTotals = buildCartObject(itemsToOrder);

    const newOrder = {
      _id: 'ord_' + Date.now(),
      orderId,
      user: currentUser._id || 'usr_client_1',
      businessName: currentUser.businessDetails?.shopName || 'Murugan Super Speciality Pharmacy',
      drugLicenseNumber: currentUser.businessDetails?.drugLicenseNumber || 'TN/ERD/20B/88219 & 21B/88220',
      gstin: currentUser.businessDetails?.gstin || '33AAACM5542G1ZP',
      items: orderTotals.items,
      subtotal: orderTotals.subtotal,
      cgst: +(orderTotals.gstTotal / 2).toFixed(2),
      sgst: +(orderTotals.gstTotal / 2).toFixed(2),
      igst: 0,
      gstTotal: orderTotals.gstTotal,
      grandTotal: orderTotals.grandTotal,
      deliveryAddress: data.deliveryAddress || currentUser.addresses?.[0] || {
        addressLine: '142, Perundurai Main Road',
        city: 'Erode',
        district: 'Erode',
        state: 'Tamil Nadu',
        pincode: '638001',
        phone: currentUser.phone || '9443210987',
      },
      deliveryAreaName: pinObj?.deliveryAreaName || 'Erode Central & Suburbs',
      paymentMethod: data.paymentMethod || 'Direct B2B Bank Transfer (NEFT/RTGS)',
      paymentStatus: data.paymentMethod?.includes('Credit') ? 'Credit Approved' : 'Pending Settlement',
      invoiceNumber,
      status: 'Pending',
      statusHistory: [
        { status: 'Pending', timestamp: new Date().toISOString(), note: 'Order placed via wholesale portal' },
      ],
      createdAt: new Date().toISOString(),
    };

    const newInvoice = {
      _id: 'inv_' + Date.now(),
      invoiceNumber,
      order: newOrder._id,
      orderId,
      user: newOrder.user,
      sellerDetails: {
        companyName: 'SAKTHI MURUGAN MEDICAL AGENCY',
        address: '50, 1st Floor, Kamaraj Street, Erode, Tamil Nadu - 638001',
        phone: '9994446994, 9865730150',
        email: 'orders@sakthimuruganmedicals.com',
        drugLicenseNumber: 'TN/ERD/20B/10492 & 21B/10493',
        gstin: '33AABCS1234F1Z8',
      },
      buyerDetails: {
        shopName: newOrder.businessName,
        contactPerson: currentUser.name,
        phone: newOrder.deliveryAddress.phone || currentUser.phone,
        email: currentUser.email,
        addressLine: newOrder.deliveryAddress.addressLine,
        city: newOrder.deliveryAddress.city,
        district: newOrder.deliveryAddress.district,
        state: newOrder.deliveryAddress.state || 'Tamil Nadu',
        pincode: newOrder.deliveryAddress.pincode,
        drugLicenseNumber: newOrder.drugLicenseNumber,
        gstin: newOrder.gstin,
      },
      items: orderTotals.items,
      subtotal: orderTotals.subtotal,
      cgst: newOrder.cgst,
      sgst: newOrder.sgst,
      igst: 0,
      gstTotal: orderTotals.gstTotal,
      grandTotal: orderTotals.grandTotal,
      paymentStatus: newOrder.paymentStatus,
      paymentMethod: newOrder.paymentMethod,
      issuedDate: new Date().toISOString(),
    };

    orders.unshift(newOrder);
    invoices.unshift(newInvoice);
    saveStoredOrders(orders);
    saveStoredInvoices(invoices);
    safeSave('smm_cart_v2', []);

    return {
      status: 201,
      data: { success: true, message: 'Wholesale order confirmed successfully', order: newOrder },
    };
  }

  if (path === '/orders/my-orders' && method === 'get') {
    const orders = getStoredOrders();
    return { status: 200, data: { success: true, count: orders.length, orders } };
  }

  if (path === '/orders' && method === 'get') {
    const orders = getStoredOrders();
    return { status: 200, data: { success: true, count: orders.length, orders } };
  }

  if (path.startsWith('/orders/') && path.endsWith('/status') && method === 'patch') {
    const id = path.split('/')[2];
    const orders = getStoredOrders();
    const target = orders.find((o) => o._id === id || o.orderId === id);
    if (target) {
      target.status = data.status;
      target.statusHistory = target.statusHistory || [];
      target.statusHistory.push({
        status: data.status,
        timestamp: new Date().toISOString(),
        note: data.note || `Order marked as ${data.status}`,
      });
      saveStoredOrders(orders);
      return { status: 200, data: { success: true, order: target } };
    }
    return { status: 404, data: { success: false, message: 'Order not found' } };
  }

  if (path.startsWith('/orders/') && method === 'get') {
    const id = path.split('/')[2];
    const orders = getStoredOrders();
    const single = orders.find((o) => o._id === id || o.orderId === id);
    if (single) {
      return { status: 200, data: { success: true, order: single } };
    }
    return { status: 404, data: { success: false, message: 'Order not found' } };
  }

  if (path === '/invoices' && method === 'get') {
    const invoices = getStoredInvoices();
    return { status: 200, data: { success: true, count: invoices.length, invoices } };
  }

  if (path.startsWith('/invoices/') && method === 'get') {
    const id = path.split('/')[2];
    const invoices = getStoredInvoices();
    const single = invoices.find((inv) => inv._id === id || inv.invoiceNumber === id || inv.orderId === id);
    if (single) {
      return { status: 200, data: { success: true, invoice: single } };
    }
    return { status: 404, data: { success: false, message: 'Invoice not found' } };
  }

  // 10. Admin & Business Applications
  if (path === '/admin/stats' && method === 'get') {
    const users = getStoredUsers();
    const orders = getStoredOrders();
    const medicines = getStoredMedicines();
    const apps = getStoredApplications();
    const pins = getStoredPincodes();

    const pendingApps = apps.filter((a) => a.status === 'pending');
    const approvedClients = users.filter((u) => u.role === 'client' && u.accountStatus === 'approved');
    const lowStockCount = medicines.filter((m) => Number(m.stock) <= Number(m.lowStockThreshold || 20)).length;
    const totalRevenue = orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + Number(o.grandTotal || 0), 0);

    return {
      status: 200,
      data: {
        success: true,
        stats: {
          totalClients: users.filter((u) => u.role === 'client').length,
          pendingApprovals: pendingApps.length,
          approvedClients: approvedClients.length,
          totalMedicines: medicines.length,
          lowStockCount,
          totalOrders: orders.length,
          activeDeliveryAreas: deliveryAreasData.length,
          totalPincodes: pins.length,
          totalRevenue: +totalRevenue.toFixed(2),
        },
      },
    };
  }

  if (path === '/admin/users' && method === 'get') {
    const users = getStoredUsers();
    return { status: 200, data: { success: true, count: users.length, users } };
  }

  if (path === '/business-applications' && method === 'get') {
    const apps = getStoredApplications();
    return { status: 200, data: { success: true, count: apps.length, applications: apps } };
  }

  if (path.startsWith('/business-applications/') && path.endsWith('/review') && method === 'put') {
    const appId = path.split('/')[2];
    const apps = getStoredApplications();
    const users = getStoredUsers();
    const targetApp = apps.find((a) => a._id === appId);
    if (!targetApp) {
      return { status: 404, data: { success: false, message: 'Application not found' } };
    }

    const action = data.action === 'approve' ? 'approved' : 'rejected';
    targetApp.status = action;
    targetApp.reviewedAt = new Date().toISOString();
    targetApp.adminNotes = data.adminNotes || '';
    targetApp.rejectionReason = data.rejectionReason || '';
    saveStoredApplications(apps);

    const targetUser = users.find((u) => u._id === targetApp.applicant || u.email === targetApp.email);
    if (targetUser) {
      targetUser.accountStatus = action;
      targetUser.rejectionReason = data.rejectionReason || '';
      saveStoredUsers(users);
    }

    return {
      status: 200,
      data: {
        success: true,
        message: `Application ${action === 'approved' ? 'approved' : 'rejected'} successfully.`,
        application: targetApp,
      },
    };
  }

  // Fallback
  return {
    status: 200,
    data: { success: true, message: 'Completed successfully' },
  };
};
