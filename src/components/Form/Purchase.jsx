import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaShoppingCart, FaTruck, FaFileInvoice, FaChartBar, FaTrash, FaUser, FaPrint, FaPlus, FaEdit, FaCheck } from 'react-icons/fa';
import './Purchase.css';

function WarningMessage({ message, onConfirm, onCancel }) {
  return (
    <div className="purchase-warning-message">
      <p>{message}</p>
      <div className="purchase-warning-buttons">
        <button onClick={onConfirm} className="purchase-confirm-button">Confirm</button>
        <button onClick={onCancel} className="purchase-cancel-button">Cancel</button>
      </div>
    </div>
  );
}

function Purchase() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('item');
  const [items, setItems] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [purchaseOrders, setPurchaseOrders] = useState([]);
  const [purchaseReceipts, setPurchaseReceipts] = useState([]);
  const [purchaseInvoices, setPurchaseInvoices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [showWarning, setShowWarning] = useState(null);
  const [warningAction, setWarningAction] = useState(null);
  const [editingPoId, setEditingPoId] = useState(null);
  const [editingPrId, setEditingPrId] = useState(null);
  const [editingPiId, setEditingPiId] = useState(null);
  const [itemSearch, setItemSearch] = useState('');
  const [supplierSearch, setSupplierSearch] = useState('');
  const [poDateFrom, setPoDateFrom] = useState('');
  const [poDateTo, setPoDateTo] = useState('');
  const [poSelectedSupplier, setPoSelectedSupplier] = useState('');
  const [poSelectedItem, setPoSelectedItem] = useState('');
  const [prDateFrom, setPrDateFrom] = useState('');
  const [prDateTo, setPrDateTo] = useState('');
  const [prSelectedSupplier, setPrSelectedSupplier] = useState('');
  const [prSelectedItem, setPrSelectedItem] = useState('');
  const [piDateFrom, setPiDateFrom] = useState('');
  const [piDateTo, setPiDateTo] = useState('');
  const [piSelectedSupplier, setPiSelectedSupplier] = useState('');
  const [piSelectedItem, setPiSelectedItem] = useState('');
  const [reportSearch, setReportSearch] = useState('');
  const [itemFormRows, setItemFormRows] = useState([
    { item: '', masterNos: '', masterUOM: '', outerNos: '', outerUOM: '', nosNos: '', nosUOM: '' }
  ]);
  const [supplierForm, setSupplierForm] = useState({
    name: '', shopName: '', address: '', phone: '', email: ''
  });
  const [poForm, setPoForm] = useState({
    supplierId: '', name: '', shopName: '', address: '', phone: '', email: '', date: '',
    items: [{ itemId: '', quantity: '', unit: 'master', rate: '', tax: 5 }], total: 0
  });
  const [prForm, setPrForm] = useState({
    poId: '', name: '', shopName: '', address: '', phone: '', email: '', date: '',
    items: [{ itemId: '', quantity: '', unit: 'master', status: 'Accepted', rate: '', tax: 5 }], total: 0
  });
  const [piForm, setPiForm] = useState({
    poId: '', prId: '', name: '', shopName: '', address: '', phone: '', email: '', date: '',
    items: [{ itemId: '', quantity: '', unit: 'master', rate: '', tax: 5 }], total: 0
  });
  const [showPoFilters, setShowPoFilters] = useState(false);
  const [showPrFilters, setShowPrFilters] = useState(false);
  const [showPiFilters, setShowPiFilters] = useState(false);
  const [showPoDateFilter, setShowPoDateFilter] = useState(false);
  const [showPoSupplierFilter, setShowPoSupplierFilter] = useState(false);
  const [showPoItemFilter, setShowPoItemFilter] = useState(false);
  const [showPrDateFilter, setShowPrDateFilter] = useState(false);
  const [showPrSupplierFilter, setShowPrSupplierFilter] = useState(false);
  const [showPrItemFilter, setShowPrItemFilter] = useState(false);
  const [showPiDateFilter, setShowPiDateFilter] = useState(false);
  const [showPiSupplierFilter, setShowPiSupplierFilter] = useState(false);
  const [showPiItemFilter, setShowPiItemFilter] = useState(false);
  const uomOptions = ['Carton', 'Box', 'Bag', 'Packet', 'Patty'];

  useEffect(() => {
    fetchItems();
    fetchSuppliers();
    fetchPurchaseOrders();
    fetchPurchaseReceipts();
    fetchPurchaseInvoices();
  }, []);

  useEffect(() => {
    if (editingItem) {
      setItemFormRows([{
        item: editingItem.name,
        masterNos: editingItem.boxToMaster || '',
        masterUOM: editingItem.masterUnit,
        outerNos: editingItem.masterToOuter || '',
        outerUOM: editingItem.outerUnit || '',
        nosNos: editingItem.outerToNos || '',
        nosUOM: editingItem.nosUnit
      }]);
    } else {
      setItemFormRows([{ item: '', masterNos: '', masterUOM: '', outerNos: '', outerUOM: '', nosNos: '', nosUOM: '' }]);
    }
  }, [editingItem]);

  useEffect(() => {
    if (editingSupplier) {
      setSupplierForm({ ...editingSupplier });
    } else {
      setSupplierForm({ name: '', shopName: '', address: '', phone: '', email: '' });
    }
  }, [editingSupplier]);

  const fetchItems = async () => {
    try {
      const response = await fetch('/api/purchase_items');
      if (response.ok) {
        setItems(await response.json());
      } else {
        setError('Failed to fetch items');
      }
    } catch (err) {
      setError('Failed to fetch items');
    }
  };

  const fetchSuppliers = async () => {
    try {
      const response = await fetch('/api/suppliers');
      if (response.ok) {
        setSuppliers(await response.json());
      } else {
        setError('Failed to fetch suppliers');
      }
    } catch (err) {
      setError('Failed to fetch suppliers');
    }
  };

  const fetchPurchaseOrders = async () => {
    try {
      const response = await fetch('/api/purchase_orders');
      if (response.ok) {
        setPurchaseOrders(await response.json());
      } else {
        setError('Failed to fetch purchase orders');
      }
    } catch (err) {
      setError('Failed to fetch purchase orders');
    }
  };

  const fetchPurchaseReceipts = async () => {
    try {
      const response = await fetch('/api/purchase_receipts');
      if (response.ok) {
        setPurchaseReceipts(await response.json());
      } else {
        setError('Failed to fetch purchase receipts');
      }
    } catch (err) {
      setError('Failed to fetch purchase receipts');
    }
  };

  const fetchPurchaseInvoices = async () => {
    try {
      const response = await fetch('/api/purchase_invoices');
      if (response.ok) {
        setPurchaseInvoices(await response.json());
      } else {
        setError('Failed to fetch purchase invoices');
      }
    } catch (err) {
      setError('Failed to fetch purchase invoices');
    }
  };

  const handleItemFormChange = (index, field, value) => {
    const updatedRows = [...itemFormRows];
    updatedRows[index][field] = value;
    setItemFormRows(updatedRows);
  };

  const addItemFormRow = () => {
    setItemFormRows([...itemFormRows, { item: '', masterNos: '', masterUOM: '', outerNos: '', outerUOM: '', nosNos: '', nosUOM: '' }]);
  };

  const removeItemFormRow = (index) => {
    if (itemFormRows.length > 1) {
      setItemFormRows(itemFormRows.filter((_, i) => i !== index));
    }
  };

  const handleItemSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError(null);
    for (const row of itemFormRows) {
      if (!row.item) {
        setError('Item name is required');
        setLoading(false);
        return;
      }
      if (!row.masterUOM) {
        setError('Master unit is required');
        setLoading(false);
        return;
      }
      if (!row.outerUOM) {
        setError('Outer unit is required');
        setLoading(false);
        return;
      }
      if (!row.nosUOM) {
        setError('Nos unit is required');
        setLoading(false);
        return;
      }
      if (!row.masterNos || Number(row.masterNos) <= 0) {
        setError('Number of master units per box must be positive');
        setLoading(false);
        return;
      }
      if (!row.outerNos || Number(row.outerNos) <= 0) {
        setError('Number of outer units per master must be positive');
        setLoading(false);
        return;
      }
      if (!row.nosNos || Number(row.nosNos) <= 0) {
        setError('Number of nos units per outer must be positive');
        setLoading(false);
        return;
      }
      const conversionFactor = Number(row.outerNos) * Number(row.nosNos);
      const newItem = {
        name: row.item,
        boxToMaster: Number(row.masterNos),
        masterUnit: row.masterUOM,
        outerUnit: row.outerUOM,
        nosUnit: row.nosUOM,
        masterToOuter: Number(row.outerNos),
        outerToNos: Number(row.nosNos),
        conversionFactor,
        stockMaster: 0,
        stockOuter: 0,
        stockNos: 0,
        soldNos: 0,
        totalStock: 0
      };
      try {
        const response = await fetch('/api/purchase_items', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newItem)
        });
        if (!response.ok) {
          const errData = await response.json();
          setError(errData.error || 'Failed to add item');
          setLoading(false);
          return;
        }
      } catch (err) {
        setError('Failed to add item');
        setLoading(false);
        return;
      }
    }
    fetchItems();
    setItemFormRows([{ item: '', masterNos: '', masterUOM: '', outerNos: '', outerUOM: '', nosNos: '', nosUOM: '' }]);
    setMessage('Item(s) added successfully');
    setLoading(false);
  };

  const handleItemUpdate = async (e) => {
    e.preventDefault();
    const row = itemFormRows[0];
    setLoading(true);
    setMessage('');
    setError(null);
    if (!row.item) {
      setError('Item name is required');
      setLoading(false);
      return;
    }
    if (!row.masterUOM) {
      setError('Master unit is required');
      setLoading(false);
      return;
    }
    if (!row.outerUOM) {
      setError('Outer unit is required');
      setLoading(false);
      return;
    }
    if (!row.nosUOM) {
      setError('Nos unit is required');
      setLoading(false);
      return;
    }
    if (!row.masterNos || Number(row.masterNos) <= 0) {
      setError('Number of master units per box must be positive');
      setLoading(false);
      return;
    }
    if (!row.outerNos || Number(row.outerNos) <= 0) {
      setError('Number of outer units per master must be positive');
      setLoading(false);
      return;
    }
    if (!row.nosNos || Number(row.nosNos) <= 0) {
      setError('Number of nos units per outer must be positive');
      setLoading(false);
      return;
    }
    const conversionFactor = Number(row.outerNos) * Number(row.nosNos);
    const updatedItem = {
      name: row.item,
      boxToMaster: Number(row.masterNos),
      masterUnit: row.masterUOM,
      outerUnit: row.outerUOM,
      nosUnit: row.nosUOM,
      masterToOuter: Number(row.outerNos),
      outerToNos: Number(row.nosNos),
      conversionFactor
    };
    try {
      const response = await fetch(`/api/purchase_items/${editingItem._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedItem)
      });
      if (response.ok) {
        fetchItems();
        setMessage('Item updated successfully');
        setEditingItem(null);
        setItemFormRows([{ item: '', masterNos: '', masterUOM: '', outerNos: '', outerUOM: '', nosNos: '', nosUOM: '' }]);
      } else {
        const errData = await response.json();
        setError(errData.error || 'Failed to update item');
      }
    } catch (err) {
      setError('Failed to update item');
    }
    setLoading(false);
  };

  const deleteItem = (id) => {
    setShowWarning('Are you sure you want to delete this item?');
    setWarningAction(() => async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/purchase_items/${id}`, { method: 'DELETE' });
        if (response.ok) {
          fetchItems();
          setMessage('Item deleted successfully');
        } else {
          const errData = await response.json();
          setError(errData.error || 'Failed to delete item');
        }
      } catch (err) {
        setError('Failed to delete item');
      }
      setLoading(false);
      setShowWarning(null);
      setWarningAction(null);
    });
  };

  const handleSupplierSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm(supplierForm, 'supplier');
    if (validationError) {
      setError(validationError);
      return;
    }
    setLoading(true);
    setMessage('');
    setError(null);
    try {
      const response = await fetch('/api/suppliers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(supplierForm)
      });
      if (response.ok) {
        fetchSuppliers();
        setSupplierForm({ name: '', shopName: '', address: '', phone: '', email: '' });
        setMessage('Supplier added successfully');
      } else {
        const errData = await response.json();
        setError(errData.error || 'Failed to add supplier');
      }
    } catch (err) {
      setError('Failed to add supplier');
    }
    setLoading(false);
  };

  const handleSupplierUpdate = async (e) => {
    e.preventDefault();
    const validationError = validateForm(supplierForm, 'supplier');
    if (validationError) {
      setError(validationError);
      return;
    }
    setLoading(true);
    setMessage('');
    setError(null);
    try {
      const response = await fetch(`/api/suppliers/${editingSupplier._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(supplierForm)
      });
      if (response.ok) {
        fetchSuppliers();
        setEditingSupplier(null);
        setSupplierForm({ name: '', shopName: '', address: '', phone: '', email: '' });
        setMessage('Supplier updated successfully');
      } else {
        const errData = await response.json();
        setError(errData.error || 'Failed to update supplier');
      }
    } catch (err) {
      setError('Failed to update supplier');
    }
    setLoading(false);
  };

  const deleteSupplier = (id) => {
    setShowWarning('Are you sure you want to delete this supplier?');
    setWarningAction(() => async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/suppliers/${id}`, { method: 'DELETE' });
        if (response.ok) {
          fetchSuppliers();
          setMessage('Supplier deleted successfully');
        } else {
          const errData = await response.json();
          setError(errData.error || 'Failed to delete supplier');
        }
      } catch (err) {
        setError('Failed to delete supplier');
      }
      setLoading(false);
      setShowWarning(null);
      setWarningAction(null);
    });
  };

  const handlePoFormChange = (index, field, value) => {
    const newItems = [...poForm.items];
    newItems[index][field] = value;
    const updatedPoForm = { ...poForm, items: newItems };
    const totals = calculateTotals(updatedPoForm.items);
    setPoForm({ ...updatedPoForm, total: totals.grandTotal });
  };

  const addPoItem = () => {
    const newItems = [...poForm.items, { itemId: '', quantity: '', unit: 'master', rate: '', tax: 5 }];
    const totals = calculateTotals(newItems);
    setPoForm({
      ...poForm,
      items: newItems,
      total: totals.grandTotal
    });
  };

  const removePoItem = (index) => {
    if (poForm.items.length > 1) {
      const newItems = poForm.items.filter((_, i) => i !== index);
      const totals = calculateTotals(newItems);
      setPoForm({ ...poForm, items: newItems, total: totals.grandTotal });
    }
  };

  const handlePrFormChange = (index, field, value) => {
    const newItems = [...prForm.items];
    newItems[index][field] = value;
    const updatedPrForm = { ...prForm, items: newItems };
    const totals = calculateTotals(updatedPrForm.items);
    setPrForm({ ...updatedPrForm, total: totals.grandTotal });
  };

  const addPrItem = () => {
    const newItems = [...prForm.items, { itemId: '', quantity: '', unit: 'master', status: 'Accepted', rate: '', tax: 5 }];
    const totals = calculateTotals(newItems);
    setPrForm({
      ...prForm,
      items: newItems,
      total: totals.grandTotal
    });
  };

  const removePrItem = (index) => {
    if (prForm.items.length > 1) {
      const newItems = prForm.items.filter((_, i) => i !== index);
      const totals = calculateTotals(newItems);
      setPrForm({ ...prForm, items: newItems, total: totals.grandTotal });
    }
  };

  const handlePiFormChange = (index, field, value) => {
    const newItems = [...piForm.items];
    newItems[index][field] = value;
    const updatedPiForm = { ...piForm, items: newItems };
    const totals = calculateTotals(updatedPiForm.items);
    setPiForm({ ...updatedPiForm, total: totals.grandTotal });
  };

  const addPiItem = () => {
    const newItems = [...piForm.items, { itemId: '', quantity: '', unit: 'master', rate: '', tax: 5 }];
    const totals = calculateTotals(newItems);
    setPiForm({
      ...piForm,
      items: newItems,
      total: totals.grandTotal
    });
  };

  const removePiItem = (index) => {
    if (piForm.items.length > 1) {
      const newItems = piForm.items.filter((_, i) => i !== index);
      const totals = calculateTotals(newItems);
      setPiForm({ ...piForm, items: newItems, total: totals.grandTotal });
    }
  };

  const calculateTotals = (items) => {
    let subtotal = 0;
    let taxes = 0;
    items.forEach((item) => {
      const amount = Number(item.quantity || 0) * Number(item.rate || 0);
      const taxAmount = amount * (Number(item.tax || 0) / 100);
      subtotal += amount;
      taxes += taxAmount;
    });
    return { subtotal, taxes, grandTotal: subtotal + taxes };
  };

  const validateForm = (form, type) => {
    if (type === 'supplier') {
      if (!form.name) return 'Supplier name is required';
      if (!form.shopName) return 'Shop name is required';
      if (!form.address) return 'Address is required';
      if (!form.phone) return 'Phone number is required';
      if (!form.email) return 'Email is required';
    } else if (type === 'po') {
      if (!form.supplierId) return 'Supplier is required';
      if (!form.name) return 'Supplier name is required';
      if (!form.shopName) return 'Shop name is required';
      if (!form.address) return 'Address is required';
      if (!form.phone) return 'Phone number is required';
      if (!form.email) return 'Email is required';
      if (!form.date) return 'Date is required';
      for (const [index, item] of form.items.entries()) {
        if (!item.itemId) return `In item ${index + 1}: Item must be selected`;
        if (!item.quantity || Number(item.quantity) <= 0) return `In item ${index + 1}: Quantity must be positive`;
        if (item.rate && Number(item.rate) < 0) return `In item ${index + 1}: Rate cannot be negative`;
        if (item.tax === undefined || Number(item.tax) < 0) return `In item ${index + 1}: Tax cannot be negative`;
      }
    } else if (type === 'pr') {
      if (!form.poId) return 'Purchase Order is required';
      if (!form.name) return 'Supplier name is required';
      if (!form.shopName) return 'Shop name is required';
      if (!form.address) return 'Address is required';
      if (!form.phone) return 'Phone number is required';
      if (!form.email) return 'Email is required';
      if (!form.date) return 'Date is required';
      for (const [index, item] of form.items.entries()) {
        if (!item.itemId) return `In item ${index + 1}: Item must be selected`;
        if (!item.quantity || Number(item.quantity) <= 0) return `In item ${index + 1}: Quantity must be positive`;
        if (item.rate && Number(item.rate) < 0) return `In item ${index + 1}: Rate cannot be negative`;
        if (item.tax === undefined || Number(item.tax) < 0) return `In item ${index + 1}: Tax cannot be negative`;
        if (!item.status) return `In item ${index + 1}: Item status is required`;
      }
    } else if (type === 'pi') {
      if (!form.poId) return 'Purchase Order is required';
      if (!form.name) return 'Supplier name is required';
      if (!form.shopName) return 'Shop name is required';
      if (!form.address) return 'Address is required';
      if (!form.phone) return 'Phone number is required';
      if (!form.email) return 'Email is required';
      if (!form.date) return 'Date is required';
      for (const [index, item] of form.items.entries()) {
        if (!item.itemId) return `In item ${index + 1}: Item must be selected`;
        if (!item.quantity || Number(item.quantity) <= 0) return `In item ${index + 1}: Quantity must be positive`;
        if (item.rate && Number(item.rate) < 0) return `In item ${index + 1}: Rate cannot be negative`;
        if (item.tax === undefined || Number(item.tax) < 0) return `In item ${index + 1}: Tax cannot be negative`;
      }
    }
    return null;
  };

  const handlePoSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError(null);
    const validationError = validateForm(poForm, 'po');
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }
    const formWithStatus = { ...poForm, status: 'Draft' };
    try {
      let response;
      if (editingPoId) {
        response = await fetch(`/api/purchase_orders/${editingPoId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formWithStatus)
        });
      } else {
        response = await fetch('/api/purchase_orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formWithStatus)
        });
      }
      if (response.ok) {
        fetchPurchaseOrders();
        setEditingPoId(null);
        setPoForm({ supplierId: '', name: '', shopName: '', address: '', phone: '', email: '', date: '', items: [{ itemId: '', quantity: '', unit: 'master', rate: '', tax: 5 }], total: 0 });
        setMessage('Purchase Order draft saved');
      } else {
        const errData = await response.json();
        setError(errData.error || 'Failed to save purchase order');
      }
    } catch (err) {
      setError('Failed to save purchase order');
    }
    setLoading(false);
  };

  const handlePoSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError(null);
    const validationError = validateForm(poForm, 'po');
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }
    const formWithStatus = { ...poForm, status: 'Submitted' };
    try {
      let response;
      if (editingPoId) {
        response = await fetch(`/api/purchase_orders/${editingPoId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formWithStatus)
        });
      } else {
        response = await fetch('/api/purchase_orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formWithStatus)
        });
      }
      if (response.ok) {
        fetchPurchaseOrders();
        setEditingPoId(null);
        setPoForm({ supplierId: '', name: '', shopName: '', address: '', phone: '', email: '', date: '', items: [{ itemId: '', quantity: '', unit: 'master', rate: '', tax: 5 }], total: 0 });
        setMessage('Purchase Order submitted successfully');
      } else {
        const errData = await response.json();
        setError(errData.error || 'Failed to submit purchase order');
      }
    } catch (err) {
      setError('Failed to submit purchase order');
    }
    setLoading(false);
  };

  const submitPo = async (id) => {
    setLoading(true);
    setMessage('');
    setError(null);
    try {
      const response = await fetch(`/api/purchase_orders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Submitted' })
      });
      if (response.ok) {
        fetchPurchaseOrders();
        setMessage('Purchase Order submitted successfully');
      } else {
        const errData = await response.json();
        setError(errData.error || 'Failed to submit purchase order');
      }
    } catch (err) {
      setError('Failed to submit purchase order');
    }
    setLoading(false);
  };

  const editPo = (id) => {
    const po = purchaseOrders.find(p => p.id === id);
    if (po) {
      setPoForm({ ...po });
      setEditingPoId(id);
    }
  };

  const handlePrSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError(null);
    const validationError = validateForm(prForm, 'pr');
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }
    const formWithStatus = { ...prForm, status: 'Draft' };
    try {
      let response;
      if (editingPrId) {
        response = await fetch(`/api/purchase_receipts/${editingPrId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formWithStatus)
        });
      } else {
        response = await fetch('/api/purchase_receipts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formWithStatus)
        });
      }
      if (response.ok) {
        fetchPurchaseReceipts();
        fetchItems(); // in case, but for draft no
        setEditingPrId(null);
        setPrForm({ poId: '', name: '', shopName: '', address: '', phone: '', email: '', date: '', items: [{ itemId: '', quantity: '', unit: 'master', status: 'Accepted', rate: '', tax: 5 }], total: 0 });
        setMessage('Purchase Receipt draft saved');
      } else {
        const errData = await response.json();
        setError(errData.error || 'Failed to save purchase receipt');
      }
    } catch (err) {
      setError('Failed to save purchase receipt');
    }
    setLoading(false);
  };

  const handlePrSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError(null);
    const validationError = validateForm(prForm, 'pr');
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }
    const formWithStatus = { ...prForm, status: 'Submitted' };
    try {
      let response;
      if (editingPrId) {
        response = await fetch(`/api/purchase_receipts/${editingPrId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formWithStatus)
        });
      } else {
        response = await fetch('/api/purchase_receipts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formWithStatus)
        });
      }
      if (response.ok) {
        fetchPurchaseReceipts();
        fetchItems();
        setEditingPrId(null);
        setPrForm({ poId: '', name: '', shopName: '', address: '', phone: '', email: '', date: '', items: [{ itemId: '', quantity: '', unit: 'master', status: 'Accepted', rate: '', tax: 5 }], total: 0 });
        setMessage('Purchase Receipt submitted successfully');
      } else {
        const errData = await response.json();
        setError(errData.error || 'Failed to submit purchase receipt');
      }
    } catch (err) {
      setError('Failed to submit purchase receipt');
    }
    setLoading(false);
  };

  const submitPr = async (id) => {
    setLoading(true);
    setMessage('');
    setError(null);
    try {
      const response = await fetch(`/api/purchase_receipts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Submitted' })
      });
      if (response.ok) {
        fetchPurchaseReceipts();
        fetchItems();
        setMessage('Purchase Receipt submitted successfully');
      } else {
        const errData = await response.json();
        setError(errData.error || 'Failed to submit purchase receipt');
      }
    } catch (err) {
      setError('Failed to submit purchase receipt');
    }
    setLoading(false);
  };

  const editPr = (id) => {
    const pr = purchaseReceipts.find(p => p.id === id);
    if (pr) {
      setPrForm({ ...pr });
      setEditingPrId(id);
    }
  };

  const handlePiSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError(null);
    const validationError = validateForm(piForm, 'pi');
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }
    const formWithStatus = { ...piForm, status: 'Draft' };
    try {
      let response;
      if (editingPiId) {
        response = await fetch(`/api/purchase_invoices/${editingPiId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formWithStatus)
        });
      } else {
        response = await fetch('/api/purchase_invoices', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formWithStatus)
        });
      }
      if (response.ok) {
        fetchPurchaseInvoices();
        fetchItems(); // for draft no
        setEditingPiId(null);
        setPiForm({ poId: '', prId: '', name: '', shopName: '', address: '', phone: '', email: '', date: '', items: [{ itemId: '', quantity: '', unit: 'master', rate: '', tax: 5 }], total: 0 });
        setMessage('Purchase Invoice draft saved');
      } else {
        const errData = await response.json();
        setError(errData.error || 'Failed to save purchase invoice');
      }
    } catch (err) {
      setError('Failed to save purchase invoice');
    }
    setLoading(false);
  };

  const handlePiSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError(null);
    const validationError = validateForm(piForm, 'pi');
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }
    const formWithStatus = { ...piForm, status: 'Submitted' };
    try {
      let response;
      if (editingPiId) {
        response = await fetch(`/api/purchase_invoices/${editingPiId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formWithStatus)
        });
      } else {
        response = await fetch('/api/purchase_invoices', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formWithStatus)
        });
      }
      if (response.ok) {
        fetchPurchaseInvoices();
        fetchItems();
        setEditingPiId(null);
        setPiForm({ poId: '', prId: '', name: '', shopName: '', address: '', phone: '', email: '', date: '', items: [{ itemId: '', quantity: '', unit: 'master', rate: '', tax: 5 }], total: 0 });
        setMessage('Purchase Invoice submitted successfully');
      } else {
        const errData = await response.json();
        setError(errData.error || 'Failed to submit purchase invoice');
      }
    } catch (err) {
      setError('Failed to submit purchase invoice');
    }
    setLoading(false);
  };

  const submitPi = async (id) => {
    setLoading(true);
    setMessage('');
    setError(null);
    try {
      const response = await fetch(`/api/purchase_invoices/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Submitted' })
      });
      if (response.ok) {
        fetchPurchaseInvoices();
        fetchItems();
        setMessage('Purchase Invoice submitted successfully');
      } else {
        const errData = await response.json();
        setError(errData.error || 'Failed to submit purchase invoice');
      }
    } catch (err) {
      setError('Failed to submit purchase invoice');
    }
    setLoading(false);
  };

  const editPi = (id) => {
    const pi = purchaseInvoices.find(p => p.id === id);
    if (pi) {
      setPiForm({ ...pi });
      setEditingPiId(id);
    }
  };

  const deletePo = (id) => {
    setShowWarning('Are you sure you want to delete this purchase order?');
    setWarningAction(() => async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/purchase_orders/${id}`, { method: 'DELETE' });
        if (response.ok) {
          fetchPurchaseOrders();
          setMessage('Purchase Order deleted successfully');
        } else {
          const errData = await response.json();
          setError(errData.error || 'Failed to delete purchase order');
        }
      } catch (err) {
        setError('Failed to delete purchase order');
      }
      setLoading(false);
      setShowWarning(null);
      setWarningAction(null);
    });
  };

  const deletePr = (id) => {
    setShowWarning('Are you sure you want to delete this purchase receipt?');
    setWarningAction(() => async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/purchase_receipts/${id}`, { method: 'DELETE' });
        if (response.ok) {
          fetchPurchaseReceipts();
          setMessage('Purchase Receipt deleted successfully');
        } else {
          const errData = await response.json();
          setError(errData.error || 'Failed to delete purchase receipt');
        }
      } catch (err) {
        setError('Failed to delete purchase receipt');
      }
      setLoading(false);
      setShowWarning(null);
      setWarningAction(null);
    });
  };

  const deletePi = (id) => {
    setShowWarning('Are you sure you want to delete this purchase invoice?');
    setWarningAction(() => async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/purchase_invoices/${id}`, { method: 'DELETE' });
        if (response.ok) {
          fetchPurchaseInvoices();
          setMessage('Purchase Invoice deleted successfully');
        } else {
          const errData = await response.json();
          setError(errData.error || 'Failed to delete purchase invoice');
        }
      } catch (err) {
        setError('Failed to delete purchase invoice');
      }
      setLoading(false);
      setShowWarning(null);
      setWarningAction(null);
    });
  };

  const handlePrintRow = (type, data) => {
    let htmlContent;
    if (type === 'po') htmlContent = generatePoHtml(data);
    else if (type === 'pr') htmlContent = generatePrHtml(data);
    else if (type === 'pi') htmlContent = generatePiHtml(data);
    const printWindow = window.open('', '_blank');
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.print();
  };

  const generatePoHtml = (po) => {
    const itemRows = po.items.map(item => {
      const itemData = items.find(i => i._id === item.itemId) || { name: 'Unknown', masterUnit: 'Carton', outerUnit: 'Packet', nosUnit: 'Patty' };
      const unit = item.unit === 'master' ? itemData.masterUnit : item.unit === 'outer' ? itemData.outerUnit : itemData.nosUnit;
      const subtotal = Number(item.quantity) * Number(item.rate);
      const taxAmount = subtotal * (Number(item.tax) / 100);
      const total = subtotal + taxAmount;
      return `<tr><td>${itemData.name}</td><td>${item.quantity} ${unit}</td><td>${item.rate}</td><td>${item.tax}%</td><td>${subtotal.toFixed(2)}</td><td>${taxAmount.toFixed(2)}</td><td>${total.toFixed(2)}</td></tr>`;
    }).join('');
    return `
      <!DOCTYPE html>
      <html>
      <head>
      <title>Purchase Order ${po.id}</title>
      <style>
      body { font-family: Arial, sans-serif; margin: 20px; }
      h1 { color: #2c3e50; }
      table { width: 100%; border-collapse: collapse; }
      th, td { border: 1px solid #ddd; padding: 8px; }
      th { background-color: #f2f2f2; }
      .total { font-weight: bold; margin-top: 10px; }
      </style>
      </head>
      <body>
      <h1>Purchase Order: ${po.id}</h1>
      <p>Supplier Name: ${po.name}</p>
      <p>Shop Name: ${po.shopName}</p>
      <p>Address: ${po.address}</p>
      <p>Phone: ${po.phone}</p>
      <p>Email: ${po.email}</p>
      <p>Date: ${new Date(po.date).toLocaleDateString()}</p>
      <p>Status: ${po.status}</p>
      <table>
      <tr><th>Item</th><th>Quantity</th><th>Rate</th><th>Tax</th><th>Subtotal</th><th>Tax Amount</th><th>Total</th></tr>
      ${itemRows}
      </table>
      <p class="total">Grand Total: ₹${po.total.toFixed(2)}</p>
      </body>
      </html>
    `;
  };

  const generatePrHtml = (pr) => {
    const itemRows = pr.items.map(item => {
      const itemData = items.find(i => i._id === item.itemId) || { name: 'Unknown', masterUnit: 'Carton', outerUnit: 'Packet', nosUnit: 'Patty' };
      const unit = item.unit === 'master' ? itemData.masterUnit : item.unit === 'outer' ? itemData.outerUnit : itemData.nosUnit;
      const subtotal = Number(item.quantity) * Number(item.rate);
      const taxAmount = subtotal * (Number(item.tax) / 100);
      const total = subtotal + taxAmount;
      return `<tr><td>${itemData.name}</td><td>${item.quantity} ${unit}</td><td>${item.rate}</td><td>${item.tax}%</td><td>${subtotal.toFixed(2)}</td><td>${taxAmount.toFixed(2)}</td><td>${total.toFixed(2)}</td><td>${item.status}</td></tr>`;
    }).join('');
    return `
      <!DOCTYPE html>
      <html>
      <head>
      <title>Purchase Receipt ${pr.id}</title>
      <style>
      body { font-family: Arial, sans-serif; margin: 20px; }
      h1 { color: #2c3e50; }
      table { width: 100%; border-collapse: collapse; }
      th, td { border: 1px solid #ddd; padding: 8px; }
      th { background-color: #f2f2f2; }
      .total { font-weight: bold; margin-top: 10px; }
      </style>
      </head>
      <body>
      <h1>Purchase Receipt: ${pr.id}</h1>
      <p>Supplier Name: ${pr.name}</p>
      <p>Shop Name: ${pr.shopName}</p>
      <p>Address: ${pr.address}</p>
      <p>Phone: ${pr.phone}</p>
      <p>Email: ${pr.email}</p>
      <p>PO Reference: ${pr.poId}</p>
      <p>Date: ${new Date(pr.date).toLocaleDateString()}</p>
      <p>Status: ${pr.status}</p>
      <table>
      <tr><th>Item</th><th>Quantity</th><th>Rate</th><th>Tax</th><th>Subtotal</th><th>Tax Amount</th><th>Total</th><th>Status</th></tr>
      ${itemRows}
      </table>
      <p class="total">Grand Total: ₹${pr.total.toFixed(2)}</p>
      </body>
      </html>
    `;
  };

  const generatePiHtml = (pi) => {
    const itemRows = pi.items.map(item => {
      const itemData = items.find(i => i._id === item.itemId) || { name: 'Unknown', masterUnit: 'Carton', outerUnit: 'Packet', nosUnit: 'Patty' };
      const unit = item.unit === 'master' ? itemData.masterUnit : item.unit === 'outer' ? itemData.outerUnit : itemData.nosUnit;
      const subtotal = Number(item.quantity) * Number(item.rate);
      const taxAmount = subtotal * (Number(item.tax) / 100);
      const total = subtotal + taxAmount;
      return `<tr><td>${itemData.name}</td><td>${item.quantity} ${unit}</td><td>${item.rate}</td><td>${item.tax}%</td><td>${subtotal.toFixed(2)}</td><td>${taxAmount.toFixed(2)}</td><td>${total.toFixed(2)}</td></tr>`;
    }).join('');
    return `
      <!DOCTYPE html>
      <html>
      <head>
      <title>Purchase Invoice ${pi.id}</title>
      <style>
      body { font-family: Arial, sans-serif; margin: 20px; }
      h1 { color: #2c3e50; }
      table { width: 100%; border-collapse: collapse; }
      th, td { border: 1px solid #ddd; padding: 8px; }
      th { background-color: #f2f2f2; }
      .total { font-weight: bold; margin-top: 10px; }
      </style>
      </head>
      <body>
      <h1>Purchase Invoice: ${pi.id}</h1>
      <p>Supplier Name: ${pi.name}</p>
      <p>Shop Name: ${pi.shopName}</p>
      <p>Address: ${pi.address}</p>
      <p>Phone: ${pi.phone}</p>
      <p>Email: ${pi.email}</p>
      <p>PO Reference: ${pi.poId || '-'}</p>
      <p>PR Reference: ${pi.prId || '-'}</p>
      <p>Date: ${new Date(pi.date).toLocaleDateString()}</p>
      <p>Status: ${pi.status}</p>
      <table>
      <tr><th>Item</th><th>Quantity</th><th>Rate</th><th>Tax</th><th>Subtotal</th><th>Tax Amount</th><th>Total</th></tr>
      ${itemRows}
      </table>
      <p class="total">Grand Total: ₹${pi.total.toFixed(2)}</p>
      </body>
      </html>
    `;
  };

  const renderItemQuantity = (item) => {
    const itemData = items.find(i => i._id === item.itemId);
    if (!itemData) return 'Unknown Item';
    const unit = item.unit === 'master' ? itemData.masterUnit : item.unit === 'outer' ? itemData.outerUnit : itemData.nosUnit;
    return `${itemData.name}: ${item.quantity} ${unit}`;
  };

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(itemSearch.toLowerCase())
  );
  const filteredSuppliers = suppliers.filter(supplier =>
    supplier.name.toLowerCase().includes(supplierSearch.toLowerCase()) ||
    supplier.phone.includes(supplierSearch)
  );
  const filteredPurchaseOrders = purchaseOrders.filter(order => {
    const dateCondition = (!poDateFrom || new Date(order.date) >= new Date(poDateFrom)) &&
      (!poDateTo || new Date(order.date) <= new Date(poDateTo));
    const supplierCondition = !poSelectedSupplier || order.supplierId === poSelectedSupplier;
    const itemCondition = !poSelectedItem || order.items.some(item => item.itemId === poSelectedItem);
    return dateCondition && supplierCondition && itemCondition;
  });
  const filteredPurchaseReceipts = purchaseReceipts.filter(receipt => {
    const dateCondition = (!prDateFrom || new Date(receipt.date) >= new Date(prDateFrom)) &&
      (!prDateTo || new Date(receipt.date) <= new Date(prDateTo));
    const supplierCondition = !prSelectedSupplier || receipt.name === prSelectedSupplier; // adjust if supplierId
    const itemCondition = !prSelectedItem || receipt.items.some(item => item.itemId === prSelectedItem);
    return dateCondition && supplierCondition && itemCondition;
  });
  const filteredPurchaseInvoices = purchaseInvoices.filter(invoice => {
    const dateCondition = (!piDateFrom || new Date(invoice.date) >= new Date(piDateFrom)) &&
      (!piDateTo || new Date(invoice.date) <= new Date(piDateTo));
    const supplierCondition = !piSelectedSupplier || invoice.name === piSelectedSupplier;
    const itemCondition = !piSelectedItem || invoice.items.some(item => item.itemId === piSelectedItem);
    return dateCondition && supplierCondition && itemCondition;
  });
  const filteredReportItems = items.filter(item =>
    item.name.toLowerCase().includes(reportSearch.toLowerCase())
  );

  const tabs = [
    { key: 'item', name: 'Items', icon: <FaShoppingCart /> },
    { key: 'supplier', name: 'Suppliers', icon: <FaUser /> },
    { key: 'order', name: 'Purchase Order', icon: <FaShoppingCart /> },
    { key: 'receipt', name: 'Purchase Receipt', icon: <FaTruck /> },
    { key: 'invoice', name: 'Purchase Invoice', icon: <FaFileInvoice /> },
    { key: 'report', name: 'Reports', icon: <FaChartBar /> },
  ];

  return (
    <div className="purchase-container">
      <div className="purchase-sidebar">
        <h2>Purchase Module</h2>
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`purchase-tab-button ${activeTab === tab.key ? 'active' : ''}`}
          >
            {tab.icon}
            <span>{tab.name}</span>
          </button>
        ))}
      </div>
      <div className="purchase-content">
        <button onClick={() => navigate('/admin')} className="purchase-back-button">
          <FaArrowLeft />
        </button>
        <div className="purchase-main-content">
          <h2>Purchase Module</h2>
          {loading && <p className="purchase-loading">Loading...</p>}
          {(error || message) && (
            <p className={`purchase-message ${error ? 'error' : 'success'}`}>
              {error || message}
            </p>
          )}
          {showWarning && (
            <WarningMessage
              message={showWarning}
              onConfirm={warningAction}
              onCancel={() => { setShowWarning(null); setWarningAction(null); }}
            />
          )}
          {activeTab === 'item' && (
            <div className="purchase-section">
              <div className="purchase-header">
                <h3>Manage Items</h3>
                <div className="purchase-filter-group-center">
                  <input
                    type="text"
                    placeholder="Search items by name"
                    value={itemSearch}
                    onChange={(e) => setItemSearch(e.target.value)}
                    className="purchase-input"
                  />
                </div>
              </div>
              <div className="purchase-form">
                <table className="purchase-table">
                  <thead>
                    <tr>
                      <th rowSpan="2">Item</th>
                      <th colSpan="2">Master</th>
                      <th colSpan="2">Outer</th>
                      <th colSpan="2">Nos</th>
                      <th rowSpan="2">Actions</th>
                    </tr>
                    <tr>
                      <th>Nos</th>
                      <th>UOM</th>
                      <th>Nos</th>
                      <th>UOM</th>
                      <th>Nos</th>
                      <th>UOM</th>
                    </tr>
                  </thead>
                  <tbody>
                    {itemFormRows.map((row, idx) => (
                      <tr key={idx}>
                        <td>
                          <input
                            type="text"
                            value={row.item}
                            onChange={(e) => handleItemFormChange(idx, 'item', e.target.value)}
                            placeholder="Item name"
                            className="purchase-input"
                            required
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            value={row.masterNos}
                            onChange={(e) => handleItemFormChange(idx, 'masterNos', e.target.value)}
                            placeholder="Nos"
                            className="purchase-input"
                            required
                          />
                        </td>
                        <td>
                          <select
                            value={row.masterUOM}
                            onChange={(e) => handleItemFormChange(idx, 'masterUOM', e.target.value)}
                            className="purchase-input select"
                            required
                          >
                            <option value="">Select UOM</option>
                            {uomOptions.map(uom => (
                              <option key={uom} value={uom}>{uom}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <input
                            type="number"
                            value={row.outerNos}
                            onChange={(e) => handleItemFormChange(idx, 'outerNos', e.target.value)}
                            placeholder="Nos"
                            className="purchase-input"
                            required
                          />
                        </td>
                        <td>
                          <select
                            value={row.outerUOM}
                            onChange={(e) => handleItemFormChange(idx, 'outerUOM', e.target.value)}
                            className="purchase-input select"
                            required
                          >
                            <option value="">Select UOM</option>
                            {uomOptions.map(uom => (
                              <option key={uom} value={uom}>{uom}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <input
                            type="number"
                            value={row.nosNos}
                            onChange={(e) => handleItemFormChange(idx, 'nosNos', e.target.value)}
                            placeholder="Nos"
                            className="purchase-input"
                            required
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            value={row.nosUOM}
                            onChange={(e) => handleItemFormChange(idx, 'nosUOM', e.target.value)}
                            placeholder="Nos UOM (e.g., Patty)"
                            className="purchase-input"
                            required
                          />
                        </td>
                        <td>
                          {!editingItem && (
                            <button
                              type="button"
                              onClick={() => removeItemFormRow(idx)}
                              className="purchase-button delete"
                              disabled={itemFormRows.length === 1}
                            >
                              <FaTrash />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="purchase-form-buttons">
                  {!editingItem && (
                    <button type="button" onClick={addItemFormRow} className="purchase-button add-row">
                      <FaPlus /> Add Row
                    </button>
                  )}
                  <button type="button" onClick={editingItem ? handleItemUpdate : handleItemSubmit} className="purchase-button submit">
                    {editingItem ? 'Update Item' : 'Add Item(s)'}
                  </button>
                  {editingItem && (
                    <button type="button" onClick={() => setEditingItem(null)} className="purchase-button cancel">
                      Cancel
                    </button>
                  )}
                </div>
              </div>
              <h3>Items List</h3>
              <table className="purchase-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Cartons per Box</th>
                    <th>Packets per Carton</th>
                    <th>Patties per Packet</th>
                    <th>Sold (Patty)</th>
                    <th>Total Stock (Patty)</th>
                    <th>Remaining Stock (Patty)</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map(item => {
                    const remainingPatties = item.totalStock - (item.soldNos || 0);
                    return (
                      <tr key={item._id}>
                        <td>{item.name}</td>
                        <td>{item.boxToMaster} {item.masterUnit}</td>
                        <td>{item.masterToOuter} {item.outerUnit}</td>
                        <td>{item.outerToNos} {item.nosUnit}</td>
                        <td>{item.soldNos} {item.nosUnit}</td>
                        <td>{item.totalStock} {item.nosUnit}</td>
                        <td>{remainingPatties} {item.nosUnit}</td>
                        <td className="purchase-action-buttons">
                          <button onClick={() => setEditingItem(item)} className="purchase-button edit">
                            <FaEdit /> Edit
                          </button>
                          <button onClick={() => deleteItem(item._id)} className="purchase-button delete">
                            <FaTrash /> Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          {activeTab === 'supplier' && (
            <div className="purchase-section">
              <div className="purchase-header">
                <h3>Manage Suppliers</h3>
                <div className="purchase-filter-group-center">
                  <input
                    type="text"
                    placeholder="Search suppliers by name or phone"
                    value={supplierSearch}
                    onChange={(e) => setSupplierSearch(e.target.value)}
                    className="purchase-input"
                  />
                </div>
              </div>
              <div className="purchase-form">
                <div className="purchase-form-grid">
                  <input type="text" placeholder="Name" value={supplierForm.name} onChange={(e) => setSupplierForm({ ...supplierForm, name: e.target.value })} className="purchase-input" required />
                  <input type="text" placeholder="Shop Name" value={supplierForm.shopName} onChange={(e) => setSupplierForm({ ...supplierForm, shopName: e.target.value })} className="purchase-input" required />
                  <input type="text" placeholder="Address" value={supplierForm.address} onChange={(e) => setSupplierForm({ ...supplierForm, address: e.target.value })} className="purchase-input" required />
                  <input type="tel" placeholder="Phone" value={supplierForm.phone} onChange={(e) => setSupplierForm({ ...supplierForm, phone: e.target.value })} className="purchase-input" required />
                  <input type="email" placeholder="Email" value={supplierForm.email} onChange={(e) => setSupplierForm({ ...supplierForm, email: e.target.value })} className="purchase-input" required />
                </div>
                <div className="purchase-form-buttons">
                  <button type="button" onClick={editingSupplier ? handleSupplierUpdate : handleSupplierSubmit} className="purchase-button submit">
                    {editingSupplier ? 'Update Supplier' : 'Add Supplier'}
                  </button>
                  {editingSupplier && (
                    <button type="button" onClick={() => setEditingSupplier(null)} className="purchase-button cancel">
                      Cancel
                    </button>
                  )}
                </div>
              </div>
              <h3>Suppliers List</h3>
              <table className="purchase-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Shop Name</th>
                    <th>Address</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSuppliers.map(supplier => (
                    <tr key={supplier._id}>
                      <td>{supplier.name}</td>
                      <td>{supplier.shopName}</td>
                      <td>{supplier.address}</td>
                      <td>{supplier.phone}</td>
                      <td>{supplier.email}</td>
                      <td className="purchase-action-buttons">
                        <button onClick={() => setEditingSupplier(supplier)} className="purchase-button edit">
                          <FaEdit /> Edit
                        </button>
                        <button onClick={() => deleteSupplier(supplier._id)} className="purchase-button delete">
                          <FaTrash /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {activeTab === 'order' && (
            <div className="purchase-section">
              <div className="purchase-header">
                <div className="purchase-header-left">
                  <h3>Purchase Order</h3>
                  <div className="purchase-active-filters">
                    {showPoDateFilter && (
                      <>
                        <label>From: <input type="date" value={poDateFrom} onChange={(e) => setPoDateFrom(e.target.value)} className="purchase-input" /></label>
                        <label>To: <input type="date" value={poDateTo} onChange={(e) => setPoDateTo(e.target.value)} className="purchase-input" /></label>
                      </>
                    )}
                    {showPoSupplierFilter && (
                      <select
                        value={poSelectedSupplier}
                        onChange={(e) => setPoSelectedSupplier(e.target.value)}
                        className="purchase-input select"
                      >
                        <option value="">All Suppliers</option>
                        {suppliers.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                      </select>
                    )}
                    {showPoItemFilter && (
                      <select
                        value={poSelectedItem}
                        onChange={(e) => setPoSelectedItem(e.target.value)}
                        className="purchase-input select"
                      >
                        <option value="">All Items</option>
                        {items.map(i => <option key={i._id} value={i._id}>{i.name}</option>)}
                      </select>
                    )}
                  </div>
                </div>
                <div className="purchase-filter-group-right">
                  <button onClick={() => setShowPoFilters(!showPoFilters)} className="purchase-button filter">
                    Filter
                  </button>
                  {showPoFilters && (
                    <div className="purchase-filter-dropdown">
                      <button onClick={() => setShowPoDateFilter(!showPoDateFilter)} className="purchase-button filter-option">
                        {showPoDateFilter ? 'Hide' : 'Show'} Date Filter
                      </button>
                      <button onClick={() => setShowPoSupplierFilter(!showPoSupplierFilter)} className="purchase-button filter-option">
                        {showPoSupplierFilter ? 'Hide' : 'Show'} Supplier Filter
                      </button>
                      <button onClick={() => setShowPoItemFilter(!showPoItemFilter)} className="purchase-button filter-option">
                        {showPoItemFilter ? 'Hide' : 'Show'} Item Filter
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="purchase-form">
                <div className="purchase-form-split">
                  <div className="purchase-form-left">
                    <select
                      value={poForm.supplierId}
                      onChange={(e) => {
                        const supplier = suppliers.find(s => s._id === e.target.value);
                        setPoForm({
                          ...poForm,
                          supplierId: e.target.value,
                          name: supplier ? supplier.name : '',
                          shopName: supplier ? supplier.shopName : '',
                          address: supplier ? supplier.address : '',
                          phone: supplier ? supplier.phone : '',
                          email: supplier ? supplier.email : ''
                        });
                      }}
                      className="purchase-input select"
                      required
                    >
                      <option value="">Select Supplier</option>
                      {suppliers.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                    </select>
                    <input
                      type="text"
                      placeholder="Supplier Name"
                      value={poForm.name}
                      onChange={(e) => setPoForm({...poForm, name: e.target.value})}
                      className="purchase-input"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Shop Name"
                      value={poForm.shopName}
                      onChange={(e) => setPoForm({...poForm, shopName: e.target.value})}
                      className="purchase-input"
                      required
                    />
                  </div>
                  <div className="purchase-form-right">
                    <input
                      type="text"
                      placeholder="Address"
                      value={poForm.address}
                      onChange={(e) => setPoForm({...poForm, address: e.target.value})}
                      className="purchase-input"
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={poForm.phone}
                      onChange={(e) => setPoForm({...poForm, phone: e.target.value})}
                      className="purchase-input"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={poForm.email}
                      onChange={(e) => setPoForm({...poForm, email: e.target.value})}
                      className="purchase-input"
                      required
                    />
                    <input
                      type="date"
                      value={poForm.date}
                      onChange={(e) => setPoForm({...poForm, date: e.target.value})}
                      className="purchase-input"
                      required
                    />
                  </div>
                </div>
                <table className="purchase-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Quantity</th>
                      <th>Unit</th>
                      <th>Rate</th>
                      <th>Tax (%)</th>
                      <th>Amount</th>
                      <th>Tax Amount</th>
                      <th>Line Total</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {poForm.items.map((item, index) => {
                      const amount = Number(item.quantity || 0) * Number(item.rate || 0);
                      const taxAmount = amount * (Number(item.tax || 0) / 100);
                      const lineTotal = amount + taxAmount;
                      return (
                        <tr key={index}>
                          <td>
                            <select
                              value={item.itemId}
                              onChange={(e) => handlePoFormChange(index, 'itemId', e.target.value)}
                              className="purchase-input select"
                              required
                            >
                              <option value="">Select Item</option>
                              {items.map(i => <option key={i._id} value={i._id}>{i.name}</option>)}
                            </select>
                          </td>
                          <td>
                            <input
                              type="number"
                              placeholder="Quantity"
                              value={item.quantity}
                              onChange={(e) => handlePoFormChange(index, 'quantity', e.target.value)}
                              className="purchase-input"
                              required
                            />
                          </td>
                          <td>
                            <select
                              value={item.unit}
                              onChange={(e) => handlePoFormChange(index, 'unit', e.target.value)}
                              className="purchase-input select"
                            >
                              <option value="master">Master (Carton)</option>
                              <option value="outer">Outer (Packet)</option>
                              <option value="nos">Nos (Patty)</option>
                            </select>
                          </td>
                          <td>
                            <input
                              type="number"
                              placeholder="Rate"
                              value={item.rate}
                              onChange={(e) => handlePoFormChange(index, 'rate', e.target.value)}
                              className="purchase-input"
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              placeholder="Tax (%)"
                              value={item.tax}
                              onChange={(e) => handlePoFormChange(index, 'tax', e.target.value)}
                              className="purchase-input"
                              required
                            />
                          </td>
                          <td className="purchase-calculated">
                            ₹{amount.toFixed(2)}
                          </td>
                          <td className="purchase-calculated">
                            ₹{taxAmount.toFixed(2)}
                          </td>
                          <td className="purchase-calculated">
                            ₹{lineTotal.toFixed(2)}
                          </td>
                          <td>
                            <button
                              type="button"
                              onClick={() => removePoItem(index)}
                              className="purchase-button delete"
                              disabled={poForm.items.length === 1}
                            >
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {(() => {
                  const totals = calculateTotals(poForm.items);
                  return (
                    <div className="purchase-totals">
                      <div>Subtotal: ₹{totals.subtotal.toFixed(2)}</div>
                      <div>Taxes: ₹{totals.taxes.toFixed(2)}</div>
                      <strong>Grand Total: ₹{totals.grandTotal.toFixed(2)}</strong>
                    </div>
                  );
                })()}
                <div className="purchase-form-buttons">
                  <button type="button" onClick={addPoItem} className="purchase-button add-row">
                    <FaPlus /> Add Item
                  </button>
                  <button type="button" onClick={handlePoSave} className="purchase-button save">Save</button>
                  <button type="button" onClick={handlePoSubmit} className="purchase-button submit">Submit</button>
                  <button
                    type="button"
                    onClick={() => {
                      setPoForm({ supplierId: '', name: '', shopName: '', address: '', phone: '', email: '', date: '', items: [{ itemId: '', quantity: '', unit: 'master', rate: '', tax: 5 }], total: 0 });
                      setEditingPoId(null);
                    }}
                    className="purchase-button cancel"
                  >
                    Reset
                  </button>
                </div>
              </div>
              <h3>Purchase Orders</h3>
              <table className="purchase-table">
                <thead>
                  <tr>
                    <th>PO Number</th>
                    <th>Date</th>
                    <th>Supplier Name</th>
                    <th>Shop Name</th>
                    <th>Address</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Items</th>
                    <th>Total Amount</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPurchaseOrders.map(po => (
                    <tr key={po.id}>
                      <td>{po.id}</td>
                      <td>{new Date(po.date).toLocaleDateString()}</td>
                      <td>{po.name}</td>
                      <td>{po.shopName}</td>
                      <td>{po.address}</td>
                      <td>{po.phone}</td>
                      <td>{po.email}</td>
                      <td>{po.items.map(item => <div key={item.itemId}>{renderItemQuantity(item)}</div>)}</td>
                      <td>₹{po.total.toFixed(2)}</td>
                      <td>{po.status}</td>
                      <td className="purchase-action-buttons">
                        {po.status === 'Draft' && (
                          <>
                            <button onClick={() => editPo(po.id)} className="purchase-button edit">
                              <FaEdit /> Edit
                            </button>
                            <button onClick={() => submitPo(po.id)} className="purchase-button submit">
                              <FaCheck /> Submit
                            </button>
                          </>
                        )}
                        <button onClick={() => handlePrintRow('po', po)} className="purchase-button print">
                          <FaPrint /> Print
                        </button>
                        <button onClick={() => deletePo(po.id)} className="purchase-button delete">
                          <FaTrash /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {activeTab === 'receipt' && (
            <div className="purchase-section">
              <div className="purchase-header">
                <div className="purchase-header-left">
                  <h3>Purchase Receipt</h3>
                  <div className="purchase-active-filters">
                    {showPrDateFilter && (
                      <>
                        <label>From: <input type="date" value={prDateFrom} onChange={(e) => setPrDateFrom(e.target.value)} className="purchase-input" /></label>
                        <label>To: <input type="date" value={prDateTo} onChange={(e) => setPrDateTo(e.target.value)} className="purchase-input" /></label>
                      </>
                    )}
                    {showPrSupplierFilter && (
                      <select
                        value={prSelectedSupplier}
                        onChange={(e) => setPrSelectedSupplier(e.target.value)}
                        className="purchase-input select"
                      >
                        <option value="">All Suppliers</option>
                        {suppliers.map(s => <option key={s._id} value={s.name}>{s.name}</option>)}
                      </select>
                    )}
                    {showPrItemFilter && (
                      <select
                        value={prSelectedItem}
                        onChange={(e) => setPrSelectedItem(e.target.value)}
                        className="purchase-input select"
                      >
                        <option value="">All Items</option>
                        {items.map(i => <option key={i._id} value={i._id}>{i.name}</option>)}
                      </select>
                    )}
                  </div>
                </div>
                <div className="purchase-filter-group-right">
                  <button onClick={() => setShowPrFilters(!showPrFilters)} className="purchase-button filter">
                    Filter
                  </button>
                  {showPrFilters && (
                    <div className="purchase-filter-dropdown">
                      <button onClick={() => setShowPrDateFilter(!showPrDateFilter)} className="purchase-button filter-option">
                        {showPrDateFilter ? 'Hide' : 'Show'} Date Filter
                      </button>
                      <button onClick={() => setShowPrSupplierFilter(!showPrSupplierFilter)} className="purchase-button filter-option">
                        {showPrSupplierFilter ? 'Hide' : 'Show'} Supplier Filter
                      </button>
                      <button onClick={() => setShowPrItemFilter(!showPrItemFilter)} className="purchase-button filter-option">
                        {showPrItemFilter ? 'Hide' : 'Show'} Item Filter
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="purchase-form">
                <div className="purchase-form-split">
                  <div className="purchase-form-left">
                    <select
                      value={prForm.poId}
                      onChange={(e) => {
                        const poId = e.target.value;
                        const po = purchaseOrders.find(p => p.id === poId);
                        const newItems = po ? po.items.map(item => ({ ...item, status: 'Accepted' })) : [];
                        const totals = calculateTotals(newItems);
                        setPrForm({
                          ...prForm,
                          poId,
                          items: newItems,
                          name: po ? po.name : '',
                          shopName: po ? po.shopName : '',
                          address: po ? po.address : '',
                          phone: po ? po.phone : '',
                          email: po ? po.email : '',
                          total: totals.grandTotal
                        });
                      }}
                      className="purchase-input select"
                      required
                    >
                      <option value="">Select PO</option>
                      {purchaseOrders.filter(po => po.status === 'Submitted').map(po => (
                        <option key={po.id} value={po.id}>{po.id}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      placeholder="Supplier Name"
                      value={prForm.name}
                      onChange={(e) => setPrForm({...prForm, name: e.target.value})}
                      className="purchase-input"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Shop Name"
                      value={prForm.shopName}
                      onChange={(e) => setPrForm({...prForm, shopName: e.target.value})}
                      className="purchase-input"
                      required
                    />
                  </div>
                  <div className="purchase-form-right">
                    <input
                      type="text"
                      placeholder="Address"
                      value={prForm.address}
                      onChange={(e) => setPrForm({...prForm, address: e.target.value})}
                      className="purchase-input"
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={prForm.phone}
                      onChange={(e) => setPrForm({...prForm, phone: e.target.value})}
                      className="purchase-input"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={prForm.email}
                      onChange={(e) => setPrForm({...prForm, email: e.target.value})}
                      className="purchase-input"
                      required
                    />
                    <input
                      type="date"
                      value={prForm.date}
                      onChange={(e) => setPrForm({...prForm, date: e.target.value})}
                      className="purchase-input"
                      required
                    />
                  </div>
                </div>
                <table className="purchase-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Quantity</th>
                      <th>Unit</th>
                      <th>Rate</th>
                      <th>Tax (%)</th>
                      <th>Amount</th>
                      <th>Tax Amount</th>
                      <th>Line Total</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prForm.items.map((item, index) => {
                      const amount = Number(item.quantity || 0) * Number(item.rate || 0);
                      const taxAmount = amount * (Number(item.tax || 0) / 100);
                      const lineTotal = amount + taxAmount;
                      return (
                        <tr key={index}>
                          <td>
                            <select
                              value={item.itemId}
                              onChange={(e) => handlePrFormChange(index, 'itemId', e.target.value)}
                              className="purchase-input select"
                              required
                            >
                              <option value="">Select Item</option>
                              {items.map(i => <option key={i._id} value={i._id}>{i.name}</option>)}
                            </select>
                          </td>
                          <td>
                            <input
                              type="number"
                              placeholder="Quantity"
                              value={item.quantity}
                              onChange={(e) => handlePrFormChange(index, 'quantity', e.target.value)}
                              className="purchase-input"
                              required
                            />
                          </td>
                          <td>
                            <select
                              value={item.unit}
                              onChange={(e) => handlePrFormChange(index, 'unit', e.target.value)}
                              className="purchase-input select"
                            >
                              <option value="master">Master (Carton)</option>
                              <option value="outer">Outer (Packet)</option>
                              <option value="nos">Nos (Patty)</option>
                            </select>
                          </td>
                          <td>
                            <input
                              type="number"
                              placeholder="Rate"
                              value={item.rate}
                              onChange={(e) => handlePrFormChange(index, 'rate', e.target.value)}
                              className="purchase-input"
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              placeholder="Tax (%)"
                              value={item.tax}
                              onChange={(e) => handlePrFormChange(index, 'tax', e.target.value)}
                              className="purchase-input"
                              required
                            />
                          </td>
                          <td className="purchase-calculated">
                            ₹{amount.toFixed(2)}
                          </td>
                          <td className="purchase-calculated">
                            ₹{taxAmount.toFixed(2)}
                          </td>
                          <td className="purchase-calculated">
                            ₹{lineTotal.toFixed(2)}
                          </td>
                          <td>
                            <select
                              value={item.status}
                              onChange={(e) => handlePrFormChange(index, 'status', e.target.value)}
                              className="purchase-input select"
                            >
                              <option value="Accepted">Accepted</option>
                              <option value="Rejected">Rejected</option>
                            </select>
                          </td>
                          <td>
                            <button
                              type="button"
                              onClick={() => removePrItem(index)}
                              className="purchase-button delete"
                              disabled={prForm.items.length === 1}
                            >
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {(() => {
                  const totals = calculateTotals(prForm.items);
                  return (
                    <div className="purchase-totals">
                      <div>Subtotal: ₹{totals.subtotal.toFixed(2)}</div>
                      <div>Taxes: ₹{totals.taxes.toFixed(2)}</div>
                      <strong>Grand Total: ₹{totals.grandTotal.toFixed(2)}</strong>
                    </div>
                  );
                })()}
                <div className="purchase-form-buttons">
                  <button type="button" onClick={addPrItem} className="purchase-button add-row">
                    <FaPlus /> Add Item
                  </button>
                  <button type="button" onClick={handlePrSave} className="purchase-button save">Save</button>
                  <button type="button" onClick={handlePrSubmit} className="purchase-button submit">Submit</button>
                  <button
                    type="button"
                    onClick={() => {
                      setPrForm({ poId: '', name: '', shopName: '', address: '', phone: '', email: '', date: '', items: [{ itemId: '', quantity: '', unit: 'master', status: 'Accepted', rate: '', tax: 5 }], total: 0 });
                      setEditingPrId(null);
                    }}
                    className="purchase-button cancel"
                  >
                    Reset
                  </button>
                </div>
              </div>
              <h3>Purchase Receipts</h3>
              <table className="purchase-table">
                <thead>
                  <tr>
                    <th>PR Number</th>
                    <th>PO Reference</th>
                    <th>Date</th>
                    <th>Supplier Name</th>
                    <th>Shop Name</th>
                    <th>Address</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Items</th>
                    <th>Total Amount</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPurchaseReceipts.map(pr => (
                    <tr key={pr.id}>
                      <td>{pr.id}</td>
                      <td>{pr.poId}</td>
                      <td>{new Date(pr.date).toLocaleDateString()}</td>
                      <td>{pr.name}</td>
                      <td>{pr.shopName}</td>
                      <td>{pr.address}</td>
                      <td>{pr.phone}</td>
                      <td>{pr.email}</td>
                      <td>{pr.items.map(item => <div key={item.itemId}>{renderItemQuantity(item)} ({item.status})</div>)}</td>
                      <td>₹{pr.total.toFixed(2)}</td>
                      <td>{pr.status}</td>
                      <td className="purchase-action-buttons">
                        {pr.status === 'Draft' && (
                          <>
                            <button onClick={() => editPr(pr.id)} className="purchase-button edit">
                              <FaEdit /> Edit
                            </button>
                            <button onClick={() => submitPr(pr.id)} className="purchase-button submit">
                              <FaCheck /> Submit
                            </button>
                          </>
                        )}
                        <button onClick={() => handlePrintRow('pr', pr)} className="purchase-button print">
                          <FaPrint /> Print
                        </button>
                        <button onClick={() => deletePr(pr.id)} className="purchase-button delete">
                          <FaTrash /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {activeTab === 'invoice' && (
            <div className="purchase-section">
              <div className="purchase-header">
                <div className="purchase-header-left">
                  <h3>Purchase Invoice</h3>
                  <div className="purchase-active-filters">
                    {showPiDateFilter && (
                      <>
                        <label>From: <input type="date" value={piDateFrom} onChange={(e) => setPiDateFrom(e.target.value)} className="purchase-input" /></label>
                        <label>To: <input type="date" value={piDateTo} onChange={(e) => setPiDateTo(e.target.value)} className="purchase-input" /></label>
                      </>
                    )}
                    {showPiSupplierFilter && (
                      <select
                        value={piSelectedSupplier}
                        onChange={(e) => setPiSelectedSupplier(e.target.value)}
                        className="purchase-input select"
                      >
                        <option value="">All Suppliers</option>
                        {suppliers.map(s => <option key={s._id} value={s.name}>{s.name}</option>)}
                      </select>
                    )}
                    {showPiItemFilter && (
                      <select
                        value={piSelectedItem}
                        onChange={(e) => setPiSelectedItem(e.target.value)}
                        className="purchase-input select"
                      >
                        <option value="">All Items</option>
                        {items.map(i => <option key={i._id} value={i._id}>{i.name}</option>)}
                      </select>
                    )}
                  </div>
                </div>
                <div className="purchase-filter-group-right">
                  <button onClick={() => setShowPiFilters(!showPiFilters)} className="purchase-button filter">
                    Filter
                  </button>
                  {showPiFilters && (
                    <div className="purchase-filter-dropdown">
                      <button onClick={() => setShowPiDateFilter(!showPiDateFilter)} className="purchase-button filter-option">
                        {showPiDateFilter ? 'Hide' : 'Show'} Date Filter
                      </button>
                      <button onClick={() => setShowPiSupplierFilter(!showPiSupplierFilter)} className="purchase-button filter-option">
                        {showPiSupplierFilter ? 'Hide' : 'Show'} Supplier Filter
                      </button>
                      <button onClick={() => setShowPiItemFilter(!showPiItemFilter)} className="purchase-button filter-option">
                        {showPiItemFilter ? 'Hide' : 'Show'} Item Filter
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="purchase-form">
                <div className="purchase-form-split">
                  <div className="purchase-form-left">
                    <select
                      value={piForm.poId}
                      onChange={(e) => {
                        const poId = e.target.value;
                        const po = purchaseOrders.find(p => p.id === poId);
                        const newItems = po ? po.items.map(item => ({ ...item, rate: '', tax: 5 })) : [];
                        const totals = calculateTotals(newItems);
                        setPiForm({
                          ...piForm,
                          poId,
                          prId: '',
                          items: newItems,
                          name: po ? po.name : '',
                          shopName: po ? po.shopName : '',
                          address: po ? po.address : '',
                          phone: po ? po.phone : '',
                          email: po ? po.email : '',
                          total: totals.grandTotal
                        });
                      }}
                      className="purchase-input select"
                      required
                    >
                      <option value="">Select PO</option>
                      {purchaseOrders.filter(po => po.status === 'Submitted').map(po => (
                        <option key={po.id} value={po.id}>{po.id}</option>
                      ))}
                    </select>
                    <select
                      value={piForm.prId}
                      onChange={(e) => {
                        const prId = e.target.value;
                        const pr = purchaseReceipts.find(p => p.id === prId);
                        const newItems = pr ? pr.items.filter(item => item.status === 'Accepted').map(item => ({ ...item, rate: '', tax: 5 })) : piForm.items;
                        const totals = calculateTotals(newItems);
                        setPiForm({
                          ...piForm,
                          prId,
                          items: newItems,
                          total: totals.grandTotal
                        });
                      }}
                      className="purchase-input select"
                    >
                      <option value="">Select PR (Optional)</option>
                      {purchaseReceipts.filter(pr => pr.poId === piForm.poId && pr.status === 'Submitted').map(pr => (
                        <option key={pr.id} value={pr.id}>{pr.id}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      placeholder="Supplier Name"
                      value={piForm.name}
                      onChange={(e) => setPiForm({...piForm, name: e.target.value})}
                      className="purchase-input"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Shop Name"
                      value={piForm.shopName}
                      onChange={(e) => setPiForm({...piForm, shopName: e.target.value})}
                      className="purchase-input"
                      required
                    />
                  </div>
                  <div className="purchase-form-right">
                    <input
                      type="text"
                      placeholder="Address"
                      value={piForm.address}
                      onChange={(e) => setPiForm({...piForm, address: e.target.value})}
                      className="purchase-input"
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={piForm.phone}
                      onChange={(e) => setPiForm({...piForm, phone: e.target.value})}
                      className="purchase-input"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={piForm.email}
                      onChange={(e) => setPiForm({...piForm, email: e.target.value})}
                      className="purchase-input"
                      required
                    />
                    <input
                      type="date"
                      value={piForm.date}
                      onChange={(e) => setPiForm({...piForm, date: e.target.value})}
                      className="purchase-input"
                      required
                    />
                  </div>
                </div>
                <table className="purchase-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Quantity</th>
                      <th>Unit</th>
                      <th>Rate</th>
                      <th>Tax (%)</th>
                      <th>Amount</th>
                      <th>Tax Amount</th>
                      <th>Line Total</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {piForm.items.map((item, index) => {
                      const amount = Number(item.quantity || 0) * Number(item.rate || 0);
                      const taxAmount = amount * (Number(item.tax || 0) / 100);
                      const lineTotal = amount + taxAmount;
                      return (
                        <tr key={index}>
                          <td>
                            <select
                              value={item.itemId}
                              onChange={(e) => handlePiFormChange(index, 'itemId', e.target.value)}
                              className="purchase-input select"
                              required
                            >
                              <option value="">Select Item</option>
                              {items.map(i => <option key={i._id} value={i._id}>{i.name}</option>)}
                            </select>
                          </td>
                          <td>
                            <input
                              type="number"
                              placeholder="Quantity"
                              value={item.quantity}
                              onChange={(e) => handlePiFormChange(index, 'quantity', e.target.value)}
                              className="purchase-input"
                              required
                            />
                          </td>
                          <td>
                            <select
                              value={item.unit}
                              onChange={(e) => handlePiFormChange(index, 'unit', e.target.value)}
                              className="purchase-input select"
                            >
                              <option value="master">Master (Carton)</option>
                              <option value="outer">Outer (Packet)</option>
                              <option value="nos">Nos (Patty)</option>
                            </select>
                          </td>
                          <td>
                            <input
                              type="number"
                              placeholder="Rate"
                              value={item.rate}
                              onChange={(e) => handlePiFormChange(index, 'rate', e.target.value)}
                              className="purchase-input"
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              placeholder="Tax (%)"
                              value={item.tax}
                              onChange={(e) => handlePiFormChange(index, 'tax', e.target.value)}
                              className="purchase-input"
                              required
                            />
                          </td>
                          <td className="purchase-calculated">
                            ₹{amount.toFixed(2)}
                          </td>
                          <td className="purchase-calculated">
                            ₹{taxAmount.toFixed(2)}
                          </td>
                          <td className="purchase-calculated">
                            ₹{lineTotal.toFixed(2)}
                          </td>
                          <td>
                            <button
                              type="button"
                              onClick={() => removePiItem(index)}
                              className="purchase-button delete"
                              disabled={piForm.items.length === 1}
                            >
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {(() => {
                  const totals = calculateTotals(piForm.items);
                  return (
                    <div className="purchase-totals">
                      <div>Subtotal: ₹{totals.subtotal.toFixed(2)}</div>
                      <div>Taxes: ₹{totals.taxes.toFixed(2)}</div>
                      <strong>Grand Total: ₹{totals.grandTotal.toFixed(2)}</strong>
                    </div>
                  );
                })()}
                <div className="purchase-form-buttons">
                  <button type="button" onClick={addPiItem} className="purchase-button add-row">
                    <FaPlus /> Add Item
                  </button>
                  <button type="button" onClick={handlePiSave} className="purchase-button save">Save</button>
                  <button type="button" onClick={handlePiSubmit} className="purchase-button submit">Submit</button>
                  <button
                    type="button"
                    onClick={() => {
                      setPiForm({ poId: '', prId: '', name: '', shopName: '', address: '', phone: '', email: '', date: '', items: [{ itemId: '', quantity: '', unit: 'master', rate: '', tax: 5 }], total: 0 });
                      setEditingPiId(null);
                    }}
                    className="purchase-button cancel"
                  >
                    Reset
                  </button>
                </div>
              </div>
              <h3>Purchase Invoices</h3>
              <table className="purchase-table">
                <thead>
                  <tr>
                    <th>PI Number</th>
                    <th>PO Reference</th>
                    <th>PR Reference</th>
                    <th>Date</th>
                    <th>Supplier Name</th>
                    <th>Shop Name</th>
                    <th>Address</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Items</th>
                    <th>Total Amount</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPurchaseInvoices.map(pi => (
                    <tr key={pi.id}>
                      <td>{pi.id}</td>
                      <td>{pi.poId || '-'}</td>
                      <td>{pi.prId || '-'}</td>
                      <td>{new Date(pi.date).toLocaleDateString()}</td>
                      <td>{pi.name}</td>
                      <td>{pi.shopName}</td>
                      <td>{pi.address}</td>
                      <td>{pi.phone}</td>
                      <td>{pi.email}</td>
                      <td>{pi.items.map(item => <div key={item.itemId}>{renderItemQuantity(item)}</div>)}</td>
                      <td>₹{pi.total.toFixed(2)}</td>
                      <td>{pi.status}</td>
                      <td className="purchase-action-buttons">
                        {pi.status === 'Draft' && (
                          <>
                            <button onClick={() => editPi(pi.id)} className="purchase-button edit">
                              <FaEdit /> Edit
                            </button>
                            <button onClick={() => submitPi(pi.id)} className="purchase-button submit">
                              <FaCheck /> Submit
                            </button>
                          </>
                        )}
                        <button onClick={() => handlePrintRow('pi', pi)} className="purchase-button print">
                          <FaPrint /> Print
                        </button>
                        <button onClick={() => deletePi(pi.id)} className="purchase-button delete">
                          <FaTrash /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {activeTab === 'report' && (
            <div className="purchase-section">
              <div className="purchase-header">
                <h3>Stock & Sales Reports</h3>
                <div className="purchase-filter-group-center">
                  <input
                    type="text"
                    placeholder="Search items by name"
                    value={reportSearch}
                    onChange={(e) => setReportSearch(e.target.value)}
                    className="purchase-input"
                  />
                </div>
              </div>
              <h4>Stock Balance</h4>
              <table className="purchase-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Stock (Carton)</th>
                    <th>Stock (Packet)</th>
                    <th>Stock (Patty)</th>
                    <th>Total (Patty)</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReportItems.map(item => (
                    <tr key={item._id}>
                      <td>{item.name}</td>
                      <td>{item.stockMaster} {item.masterUnit}</td>
                      <td>{item.stockOuter} {item.outerUnit}</td>
                      <td>{item.stockNos} {item.nosUnit}</td>
                      <td>{item.totalStock} {item.nosUnit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <h4>Sales Report</h4>
              <table className="purchase-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Total Sold (Patty)</th>
                    <th>Remaining Stock (Patty)</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReportItems.map(item => {
                    const remainingPatties = item.totalStock - (item.soldNos || 0);
                    return (
                      <tr key={item._id}>
                        <td>{item.name}</td>
                        <td>{item.soldNos} {item.nosUnit}</td>
                        <td>{remainingPatties} {item.nosUnit}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Purchase;