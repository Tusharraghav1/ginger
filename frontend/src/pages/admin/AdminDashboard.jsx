import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Utensils,
  FolderTree,
  Calendar,
  Image as ImageIcon,
  MessageSquare,
  FileText,
  LogOut,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  Filter,
  Eye,
  RefreshCw,
  ExternalLink,
  Tag,
  Star,
  Users,
  AlertCircle,
  Upload,
  Settings,
  Mail,
  Lock,
  User,
  EyeOff
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  dashboardApi,
  menuApi,
  categoryApi,
  reservationApi,
  galleryApi,
  contactApi,
  offerApi,
  aboutApi,
  uploadApi,
  authApi
} from '../../services/api';
import Logo from '../../components/common/Logo';
import Button from '../../components/common/Button';

const AdminDashboard = () => {
  const { admin, logout, updateAdminSession } = useAuth();
  const navigate = useNavigate();

  // Active module tab
  const [activeTab, setActiveTab] = useState('overview');

  // Stats
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [notification, setNotification] = useState('');

  // Module States
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [offers, setOffers] = useState([]);
  const [aboutData, setAboutData] = useState(null);

  // Filters & Search
  const [menuSearch, setMenuSearch] = useState('');
  const [reservationFilter, setReservationFilter] = useState('all');

  // Modal forms
  const [showAddMenuModal, setShowAddMenuModal] = useState(false);
  const [editingMenuItem, setEditingMenuItem] = useState(null);
  const [menuFormData, setMenuFormData] = useState({
    name: '',
    category: 'Starters',
    price: 350,
    discountPrice: 0,
    image: '',
    isVeg: true,
    isBestseller: false,
    isFeatured: false,
    isAvailable: true,
    description: '',
    spiceLevel: 'Medium',
    preparationTime: '15-20 mins',
    ingredients: 'Fresh herbs, spices'
  });

  // Category Form
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryDesc, setNewCategoryDesc] = useState('');

  // Gallery Form
  const [showAddGalleryModal, setShowAddGalleryModal] = useState(false);
  const [galleryFormData, setGalleryFormData] = useState({
    title: '',
    category: 'Restaurant Interior',
    imageUrl: '',
    caption: '',
    isFeatured: true
  });

  // Offer Form
  const [showAddOfferModal, setShowAddOfferModal] = useState(false);
  const [offerFormData, setOfferFormData] = useState({
    title: '',
    code: 'GINGER',
    discountPercent: 15,
    description: '',
    validUntil: '2027-12-31'
  });

  // Admin Settings Form
  const [settingsForm, setSettingsForm] = useState({
    name: admin?.name || '',
    email: admin?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsStatus, setSettingsStatus] = useState({ type: '', message: '' });
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (admin) {
      setSettingsForm((prev) => ({
        ...prev,
        name: admin.name || '',
        email: admin.email || ''
      }));
    }
  }, [admin]);

  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  const handleFileUpload = async (file, target) => {
    if (!file) return;
    setUploadingImage(true);
    try {
      const res = await uploadApi.uploadImage(file);
      if (res.success && res.url) {
        if (target === 'menu') {
          setMenuFormData((prev) => ({ ...prev, image: res.url }));
        } else if (target === 'gallery') {
          setGalleryFormData((prev) => ({ ...prev, imageUrl: res.url }));
        }
        showToast(
          res.storage === 'cloudinary'
            ? 'Image uploaded to Cloudinary!'
            : 'Image uploaded successfully!'
        );
      }
    } catch (err) {
      showToast(err.message || 'Image upload failed');
    } finally {
      setUploadingImage(false);
    }
  };

  // Fetch Dashboard Stats & Primary Data
  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [
        statsRes,
        menuRes,
        catRes,
        resRes,
        galRes,
        contactRes,
        offerRes,
        aboutRes
      ] = await Promise.all([
        dashboardApi.getStats(),
        menuApi.getAll(),
        categoryApi.getAll(),
        reservationApi.getAll(),
        galleryApi.getAll(),
        contactApi.getAll(),
        offerApi.getAll({ all: 'true' }),
        aboutApi.get()
      ]);

      if (statsRes.data) setStats(statsRes.data);
      if (menuRes.data) setMenuItems(menuRes.data);
      if (catRes.data) setCategories(catRes.data);
      if (resRes.data) setReservations(resRes.data);
      if (galRes.data) setGalleryImages(galRes.data);
      if (contactRes.data) setContacts(contactRes.data);
      if (offerRes.data) setOffers(offerRes.data);
      if (aboutRes.data) setAboutData(aboutRes.data);
    } catch (err) {
      console.error('Error loading admin dashboard:', err);
      showToast('Error fetching dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  // ---------------- MENU ACTIONS ----------------
  const handleSaveMenuItem = async (e) => {
    e.preventDefault();
    if (!menuFormData.image) {
      showToast('Please choose a food image first');
      return;
    }
    try {
      const payload = {
        ...menuFormData,
        price: Number(menuFormData.price),
        discountPrice: Number(menuFormData.discountPrice || 0),
        ingredients: typeof menuFormData.ingredients === 'string'
          ? menuFormData.ingredients.split(',').map((s) => s.trim()).filter(Boolean)
          : menuFormData.ingredients
      };

      if (editingMenuItem) {
        await menuApi.update(editingMenuItem._id, payload);
        showToast('Menu item updated successfully!');
      } else {
        await menuApi.create(payload);
        showToast('New menu item created successfully!');
      }

      setShowAddMenuModal(false);
      setEditingMenuItem(null);
      const res = await menuApi.getAll();
      if (res.data) setMenuItems(res.data);
    } catch (err) {
      showToast(err.message || 'Failed to save menu item');
    }
  };

  const handleToggleMenuAvailability = async (item) => {
    try {
      await menuApi.update(item._id, { isAvailable: !item.isAvailable });
      setMenuItems((prev) =>
        prev.map((m) => (m._id === item._id ? { ...m, isAvailable: !m.isAvailable } : m))
      );
      showToast(`Item marked as ${!item.isAvailable ? 'Available' : 'Unavailable'}`);
    } catch (err) {
      showToast('Failed to update status');
    }
  };

  const handleDeleteMenuItem = async (id) => {
    if (!window.confirm('Are you sure you want to delete this menu item?')) return;
    try {
      await menuApi.delete(id);
      setMenuItems((prev) => prev.filter((m) => m._id !== id));
      showToast('Menu item deleted');
    } catch (err) {
      showToast('Failed to delete item');
    }
  };

  // ---------------- CATEGORY ACTIONS ----------------
  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    try {
      const res = await categoryApi.create({
        name: newCategoryName.trim(),
        description: newCategoryDesc.trim()
      });
      if (res.data) {
        setCategories((prev) => [...prev, res.data]);
        setNewCategoryName('');
        setNewCategoryDesc('');
        showToast('Category created!');
      }
    } catch (err) {
      showToast(err.message || 'Failed to create category');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      await categoryApi.delete(id);
      setCategories((prev) => prev.filter((c) => c._id !== id));
      showToast('Category deleted');
    } catch (err) {
      showToast('Failed to delete category');
    }
  };

  // ---------------- RESERVATION ACTIONS ----------------
  const handleUpdateReservationStatus = async (id, newStatus) => {
    try {
      await reservationApi.update(id, { status: newStatus });
      setReservations((prev) =>
        prev.map((r) => (r._id === id ? { ...r, status: newStatus } : r))
      );
      showToast(`Reservation status updated to ${newStatus}`);
    } catch (err) {
      showToast('Failed to update reservation');
    }
  };

  const handleDeleteReservation = async (id) => {
    if (!window.confirm('Delete this booking record?')) return;
    try {
      await reservationApi.delete(id);
      setReservations((prev) => prev.filter((r) => r._id !== id));
      showToast('Reservation removed');
    } catch (err) {
      showToast('Failed to delete reservation');
    }
  };

  // ---------------- GALLERY ACTIONS ----------------
  const handleAddGalleryImage = async (e) => {
    e.preventDefault();
    if (!galleryFormData.imageUrl) {
      showToast('Please choose an image first');
      return;
    }
    try {
      const res = await galleryApi.create(galleryFormData);
      if (res.data) {
        setGalleryImages((prev) => [res.data, ...prev]);
        setGalleryFormData({
          title: '',
          category: 'Restaurant Interior',
          imageUrl: '',
          caption: '',
          isFeatured: true
        });
        setShowAddGalleryModal(false);
        showToast('Gallery image added!');
      }
    } catch (err) {
      showToast(err.message || 'Failed to add image');
    }
  };

  const handleDeleteGalleryImage = async (id) => {
    if (!window.confirm('Delete this gallery photo?')) return;
    try {
      await galleryApi.delete(id);
      setGalleryImages((prev) => prev.filter((g) => g._id !== id));
      showToast('Gallery photo deleted');
    } catch (err) {
      showToast('Failed to delete image');
    }
  };

  // ---------------- ENQUIRY ACTIONS ----------------
  const handleUpdateContactStatus = async (id, status) => {
    try {
      await contactApi.update(id, { status });
      setContacts((prev) =>
        prev.map((c) => (c._id === id ? { ...c, status } : c))
      );
      showToast(`Inquiry marked as ${status}`);
    } catch (err) {
      showToast('Failed to update inquiry');
    }
  };

  const handleDeleteContact = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    try {
      await contactApi.delete(id);
      setContacts((prev) => prev.filter((c) => c._id !== id));
      showToast('Inquiry removed');
    } catch (err) {
      showToast('Failed to delete inquiry');
    }
  };

  // ---------------- OFFER ACTIONS ----------------
  const handleAddOffer = async (e) => {
    e.preventDefault();
    try {
      const res = await offerApi.create(offerFormData);
      if (res.data) {
        setOffers((prev) => [res.data, ...prev]);
        setShowAddOfferModal(false);
        showToast('Special Offer created!');
      }
    } catch (err) {
      showToast(err.message || 'Failed to create offer');
    }
  };

  const handleDeleteOffer = async (id) => {
    if (!window.confirm('Delete this offer?')) return;
    try {
      await offerApi.delete(id);
      setOffers((prev) => prev.filter((o) => o._id !== id));
      showToast('Offer removed');
    } catch (err) {
      showToast('Failed to delete offer');
    }
  };

  // ---------------- CONTENT / ABOUT ACTIONS ----------------
  const handleSaveAboutData = async (e) => {
    e.preventDefault();
    try {
      await aboutApi.update(aboutData);
      showToast('Restaurant details updated successfully!');
    } catch (err) {
      showToast('Failed to update details');
    }
  };

  // ---------------- ADMIN SETTINGS ACTIONS ----------------
  const handleUpdateAdminSettings = async (e) => {
    e.preventDefault();
    setSettingsStatus({ type: '', message: '' });

    const isChangingEmail =
      settingsForm.email.toLowerCase().trim() !== (admin?.email || '').toLowerCase().trim();
    const isChangingPassword = Boolean(settingsForm.newPassword && settingsForm.newPassword.trim());

    if ((isChangingEmail || isChangingPassword) && !settingsForm.currentPassword) {
      const msg = 'Please enter your current password to change email or password.';
      setSettingsStatus({ type: 'error', message: msg });
      showToast(msg);
      return;
    }

    if (settingsForm.newPassword && settingsForm.newPassword !== settingsForm.confirmPassword) {
      const msg = 'New password and confirm password do not match.';
      setSettingsStatus({ type: 'error', message: msg });
      showToast(msg);
      return;
    }

    setSavingSettings(true);
    try {
      const payload = {
        name: settingsForm.name,
        email: settingsForm.email
      };
      if (settingsForm.currentPassword) {
        payload.currentPassword = settingsForm.currentPassword;
      }
      if (settingsForm.newPassword) {
        payload.newPassword = settingsForm.newPassword;
      }

      const res = await authApi.updateDetails(payload);
      if (res.success && res.admin) {
        updateAdminSession(res.token, res.admin);
        setSettingsForm((prev) => ({
          ...prev,
          name: res.admin.name,
          email: res.admin.email,
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        }));
        const msg = 'Admin email / password updated successfully! Use your new credentials on next login.';
        setSettingsStatus({ type: 'success', message: msg });
        showToast('Admin email / password updated successfully!');
      }
    } catch (err) {
      const msg = err.message || 'Failed to update admin settings';
      setSettingsStatus({ type: 'error', message: msg });
      showToast(msg);
    } finally {
      setSavingSettings(false);
    }
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'menu', label: 'Menu Management', icon: Utensils, count: menuItems.length },
    { id: 'categories', label: 'Categories', icon: FolderTree, count: categories.length },
    { id: 'reservations', label: 'Reservations', icon: Calendar, count: reservations.filter(r => r.status === 'Pending').length },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon, count: galleryImages.length },
    { id: 'enquiries', label: 'Enquiries', icon: MessageSquare, count: contacts.filter(c => c.status === 'new').length },
    { id: 'settings', label: 'Admin Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-[#080808] flex flex-col md:flex-row text-white">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-5 right-5 z-50 bg-[#D9A92E] text-black px-5 py-3 rounded-xl font-semibold text-xs shadow-2xl flex items-center gap-2 animate-in slide-in-from-top">
          <CheckCircle2 className="w-4 h-4" />
          <span>{notification}</span>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#15110C] border-r border-[#55401C] flex flex-col justify-between p-4 sm:p-6 flex-shrink-0">
        <div className="space-y-6">
          {/* Logo & Public Link */}
          <div>
            <Logo size="sm" showTagline={false} />
            <div className="mt-3 flex items-center justify-between text-xs text-[#8F877C]">
              <span>Management Suite</span>
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                className="text-[#D9A92E] hover:underline flex items-center gap-1"
              >
                <span>Live Site</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium tracking-wide transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#F5D36D] to-[#D9A92E] text-black font-bold shadow-[0_0_15px_rgba(217,169,46,0.3)]'
                      : 'text-[#C7C0B4] hover:bg-[#1C160F] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.count !== undefined && item.count > 0 && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-black text-[#D9A92E]'
                          : 'bg-[#221B13] text-[#F5D36D] border border-[#55401C]'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Info & Logout */}
        <div className="pt-6 border-t border-[#55401C]/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-[#D9A92E]/20 border border-[#D9A92E] flex items-center justify-center text-[#D9A92E] font-bold text-xs">
              {admin?.name?.charAt(0) || 'A'}
            </div>
            <div className="overflow-hidden text-left">
              <span className="block text-xs font-semibold text-white truncate">
                {admin?.name || 'Administrator'}
              </span>
              <span className="block text-[10px] text-[#8F877C] truncate">
                {admin?.email || 'admin@gingercafe.com'}
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="p-2 text-[#8F877C] hover:text-rose-400 rounded-lg hover:bg-rose-500/10 transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto max-h-screen">
        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-[#55401C]/60 gap-4 mb-8">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white capitalize">
              {activeTab === 'overview' ? 'Executive Dashboard' : activeTab.replace('-', ' ')}
            </h1>
            <p className="text-xs text-[#C7C0B4] mt-0.5">
              Ginger Cafe • Kitchen Operational Headquarters
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadDashboardData}
              className="p-2 rounded-xl bg-[#15110C] border border-[#55401C] text-[#C7C0B4] hover:text-[#D9A92E] hover:border-[#D9A92E] transition-all"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>

            {activeTab === 'menu' && (
              <Button
                variant="primary"
                size="sm"
                icon={Plus}
                onClick={() => {
                  setEditingMenuItem(null);
                  setMenuFormData({
                    name: '',
                    category: categories[0]?.name || 'Starters',
                    price: 350,
                    discountPrice: 0,
                    image: '',
                    isVeg: true,
                    isBestseller: false,
                    isFeatured: false,
                    isAvailable: true,
                    description: '',
                    spiceLevel: 'Medium',
                    preparationTime: '15-20 mins',
                    ingredients: 'Stone-ground spices, olive oil'
                  });
                  setShowAddMenuModal(true);
                }}
              >
                Add Menu Item
              </Button>
            )}

            {activeTab === 'gallery' && (
              <Button
                variant="primary"
                size="sm"
                icon={Plus}
                onClick={() => setShowAddGalleryModal(true)}
              >
                Upload Gallery Photo
              </Button>
            )}

            {activeTab === 'content' && (
              <Button
                variant="primary"
                size="sm"
                icon={Plus}
                onClick={() => setShowAddOfferModal(true)}
              >
                Create Promo Offer
              </Button>
            )}
          </div>
        </div>

        {/* ================= TAB 1: OVERVIEW ================= */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Metric Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="bg-[#15110C] p-5 rounded-2xl border border-[#55401C]">
                <div className="flex items-center justify-between text-xs text-[#8F877C] mb-2">
                  <span>Menu Items</span>
                  <Utensils className="w-4 h-4 text-[#D9A92E]" />
                </div>
                <div className="font-serif text-3xl font-bold text-white">
                  {stats?.totalMenuItems || menuItems.length}
                </div>
                <div className="text-[11px] text-[#C7C0B4] mt-1">Across 10 Categories</div>
              </div>

              <div className="bg-[#15110C] p-5 rounded-2xl border border-[#55401C]">
                <div className="flex items-center justify-between text-xs text-[#8F877C] mb-2">
                  <span>Table Bookings</span>
                  <Calendar className="w-4 h-4 text-[#D9A92E]" />
                </div>
                <div className="font-serif text-3xl font-bold text-white">
                  {stats?.totalReservations || reservations.length}
                </div>
                <div className="text-[11px] text-amber-400 mt-1">
                  {stats?.pendingReservations || reservations.filter(r => r.status === 'Pending').length} Pending Confirmation
                </div>
              </div>

              <div className="bg-[#15110C] p-5 rounded-2xl border border-[#55401C]">
                <div className="flex items-center justify-between text-xs text-[#8F877C] mb-2">
                  <span>Guest Inquiries</span>
                  <MessageSquare className="w-4 h-4 text-[#D9A92E]" />
                </div>
                <div className="font-serif text-3xl font-bold text-white">
                  {stats?.totalContacts || contacts.length}
                </div>
                <div className="text-[11px] text-emerald-400 mt-1">
                  {stats?.newContacts || contacts.filter(c => c.status === 'new').length} New Unread Messages
                </div>
              </div>

              <div className="bg-[#15110C] p-5 rounded-2xl border border-[#55401C]">
                <div className="flex items-center justify-between text-xs text-[#8F877C] mb-2">
                  <span>Gallery Images</span>
                  <ImageIcon className="w-4 h-4 text-[#D9A92E]" />
                </div>
                <div className="font-serif text-3xl font-bold text-white">
                  {stats?.totalGalleryImages || galleryImages.length}
                </div>
                <div className="text-[11px] text-[#C7C0B4] mt-1">High-Res Dining Showcase</div>
              </div>
            </div>

            {/* Quick Tables: Recent Reservations & Recent Contacts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Reservations */}
              <div className="bg-[#15110C] rounded-2xl border border-[#55401C] p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#D9A92E]" />
                    Recent Reservations
                  </h3>
                  <button
                    onClick={() => setActiveTab('reservations')}
                    className="text-xs text-[#D9A92E] hover:underline"
                  >
                    View All →
                  </button>
                </div>

                <div className="space-y-3">
                  {reservations.slice(0, 5).map((res) => (
                    <div
                      key={res._id}
                      className="p-3.5 bg-[#1C160F] rounded-xl border border-[#55401C]/60 flex items-center justify-between text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-[#F5D36D]">
                            {res.bookingReference}
                          </span>
                          <span className="font-medium text-white">{res.customerName}</span>
                        </div>
                        <div className="text-[11px] text-[#8F877C] mt-0.5">
                          {res.reservationDate} at {res.reservationTime} • {res.guests} Guests ({res.seatingPreference})
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            res.status === 'Confirmed'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : res.status === 'Cancelled'
                              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                              : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          }`}
                        >
                          {res.status}
                        </span>

                        {res.status === 'Pending' && (
                          <button
                            onClick={() => handleUpdateReservationStatus(res._id, 'Confirmed')}
                            className="p-1 rounded bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-black transition-colors"
                            title="Confirm"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Enquiries */}
              <div className="bg-[#15110C] rounded-2xl border border-[#55401C] p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#D9A92E]" />
                    Recent Messages & Proposals
                  </h3>
                  <button
                    onClick={() => setActiveTab('enquiries')}
                    className="text-xs text-[#D9A92E] hover:underline"
                  >
                    View All →
                  </button>
                </div>

                <div className="space-y-3">
                  {contacts.slice(0, 5).map((contact) => (
                    <div
                      key={contact._id}
                      className="p-3.5 bg-[#1C160F] rounded-xl border border-[#55401C]/60 flex items-center justify-between text-xs"
                    >
                      <div className="overflow-hidden pr-3">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-white truncate">
                            {contact.fullName}
                          </span>
                          <span className="text-[10px] uppercase px-1.5 py-0.2 bg-[#221B13] border border-[#55401C] text-[#D9A92E] rounded">
                            {contact.type}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#C7C0B4] line-clamp-1 mt-0.5">
                          {contact.message}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            contact.status === 'replied'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : 'bg-blue-500/20 text-blue-400'
                          }`}
                        >
                          {contact.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: MENU MANAGEMENT ================= */}
        {activeTab === 'menu' && (
          <div className="space-y-6">
            {/* Search & Stats Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#15110C] p-4 rounded-2xl border border-[#55401C]">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-[#8F877C] absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Filter menu items..."
                  value={menuSearch}
                  onChange={(e) => setMenuSearch(e.target.value)}
                  className="w-full bg-[#1C160F] border border-[#55401C] rounded-full py-2 pl-10 pr-4 text-xs text-white focus:border-[#D9A92E] focus:outline-none"
                />
              </div>

              <div className="text-xs text-[#C7C0B4]">
                Total: <strong className="text-white">{menuItems.length}</strong> dishes
              </div>
            </div>

            {/* Menu Table */}
            <div className="bg-[#15110C] rounded-2xl border border-[#55401C] overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#1C160F] text-[#C7C0B4] uppercase tracking-wider text-[11px] border-b border-[#55401C]">
                    <tr>
                      <th className="py-3 px-4">Item</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Price (₹)</th>
                      <th className="py-3 px-4">Diet</th>
                      <th className="py-3 px-4">Bestseller</th>
                      <th className="py-3 px-4">Availability</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#55401C]/40 text-white/90">
                    {menuItems
                      .filter((m) =>
                        m.name.toLowerCase().includes(menuSearch.toLowerCase()) ||
                        m.category.toLowerCase().includes(menuSearch.toLowerCase())
                      )
                      .map((item) => (
                        <tr key={item._id} className="hover:bg-[#1A140E] transition-colors">
                          <td className="py-3 px-4 flex items-center gap-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-10 h-10 rounded-lg object-cover border border-[#55401C]"
                            />
                            <div>
                              <strong className="block text-white font-medium">{item.name}</strong>
                              <span className="text-[10px] text-[#8F877C] line-clamp-1">{item.description}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-[#D9A92E] font-medium">{item.category}</td>
                          <td className="py-3 px-4 font-bold font-sans text-[#F5D36D]">
                            ₹{item.price}
                            {item.discountPrice > 0 && (
                              <span className="text-[10px] text-[#8F877C] line-through block">
                                ₹{item.discountPrice}
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                item.isVeg ? 'text-emerald-400 bg-emerald-500/10' : 'text-rose-400 bg-rose-500/10'
                              }`}
                            >
                              {item.isVeg ? 'Veg' : 'Non-Veg'}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            {item.isBestseller ? (
                              <span className="text-[10px] font-bold text-[#F5D36D] bg-[#D9A92E]/10 px-2 py-0.5 rounded border border-[#D9A92E]/30">
                                ★ Yes
                              </span>
                            ) : (
                              <span className="text-[10px] text-[#8F877C]">No</span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => handleToggleMenuAvailability(item)}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                                item.isAvailable
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/30'
                                  : 'bg-rose-500/20 text-rose-400 border border-rose-500/40 hover:bg-rose-500/30'
                              }`}
                            >
                              {item.isAvailable ? 'Available' : 'Out of Stock'}
                            </button>
                          </td>
                          <td className="py-3 px-4 text-right space-x-2">
                            <button
                              onClick={() => {
                                setEditingMenuItem(item);
                                setMenuFormData({
                                  name: item.name,
                                  category: item.category,
                                  price: item.price,
                                  discountPrice: item.discountPrice || 0,
                                  image: item.image,
                                  isVeg: item.isVeg,
                                  isBestseller: item.isBestseller,
                                  isFeatured: item.isFeatured,
                                  isAvailable: item.isAvailable,
                                  description: item.description,
                                  spiceLevel: item.spiceLevel || 'Medium',
                                  preparationTime: item.preparationTime || '15-20 mins',
                                  ingredients: Array.isArray(item.ingredients) ? item.ingredients.join(', ') : ''
                                });
                                setShowAddMenuModal(true);
                              }}
                              className="p-1.5 rounded-lg text-[#C7C0B4] hover:text-[#D9A92E] hover:bg-[#221B13]"
                              title="Edit"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteMenuItem(item._id)}
                              className="p-1.5 rounded-lg text-[#8F877C] hover:text-rose-400 hover:bg-rose-500/10"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 3: CATEGORIES ================= */}
        {activeTab === 'categories' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Add Category Form */}
            <div className="bg-[#15110C] p-6 rounded-2xl border border-[#55401C] h-fit">
              <h3 className="font-serif text-lg font-bold text-white mb-4">
                Add Menu Category
              </h3>
              <form onSubmit={handleAddCategory} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#C7C0B4] mb-1">
                    Category Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tandoori Starters"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl py-2 px-3 text-xs text-white focus:border-[#D9A92E] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#C7C0B4] mb-1">
                    Description
                  </label>
                  <textarea
                    rows="3"
                    placeholder="Short summary of this section..."
                    value={newCategoryDesc}
                    onChange={(e) => setNewCategoryDesc(e.target.value)}
                    className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl p-3 text-xs text-white focus:border-[#D9A92E] focus:outline-none"
                  ></textarea>
                </div>
                <Button type="submit" variant="primary" size="sm" className="w-full">
                  Create Category
                </Button>
              </form>
            </div>

            {/* Existing Categories List */}
            <div className="lg:col-span-2 bg-[#15110C] p-6 rounded-2xl border border-[#55401C]">
              <h3 className="font-serif text-lg font-bold text-white mb-4">
                Active Categories ({categories.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {categories.map((cat, i) => (
                  <div
                    key={cat._id}
                    className="p-4 bg-[#1C160F] rounded-xl border border-[#55401C]/60 flex items-center justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-mono text-[#D9A92E]">#{i + 1}</span>
                      <h4 className="font-serif font-bold text-white text-sm">{cat.name}</h4>
                      <p className="text-[11px] text-[#8F877C] mt-0.5 line-clamp-1">{cat.description || 'No description'}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteCategory(cat._id)}
                      className="p-2 text-[#8F877C] hover:text-rose-400 hover:bg-rose-500/10 rounded-lg"
                      title="Delete Category"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 4: RESERVATIONS ================= */}
        {activeTab === 'reservations' && (
          <div className="space-y-6">
            {/* Filter Bar */}
            <div className="flex items-center gap-3 bg-[#15110C] p-4 rounded-2xl border border-[#55401C] overflow-x-auto">
              <span className="text-xs text-[#8F877C] flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Status:
              </span>
              {['all', 'Pending', 'Confirmed', 'Cancelled'].map((st) => (
                <button
                  key={st}
                  onClick={() => setReservationFilter(st)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold capitalize border ${
                    reservationFilter === st
                      ? 'bg-[#D9A92E] text-black border-[#D9A92E]'
                      : 'bg-[#1C160F] text-[#C7C0B4] border-[#55401C] hover:border-[#D9A92E]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {/* Table */}
            <div className="bg-[#15110C] rounded-2xl border border-[#55401C] overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#1C160F] text-[#C7C0B4] uppercase tracking-wider text-[11px] border-b border-[#55401C]">
                    <tr>
                      <th className="py-3 px-4">Ref Code</th>
                      <th className="py-3 px-4">Guest Info</th>
                      <th className="py-3 px-4">Date & Time</th>
                      <th className="py-3 px-4">Guests</th>
                      <th className="py-3 px-4">Zone</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#55401C]/40 text-white/90">
                    {reservations
                      .filter((r) => reservationFilter === 'all' || r.status === reservationFilter)
                      .map((res) => (
                        <tr key={res._id} className="hover:bg-[#1A140E]">
                          <td className="py-3 px-4 font-mono font-bold text-[#F5D36D]">
                            {res.bookingReference}
                          </td>
                          <td className="py-3 px-4">
                            <strong className="block text-white font-medium">{res.customerName}</strong>
                            <span className="text-[11px] text-[#8F877C]">{res.phone} • {res.email}</span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="block text-white font-medium">{res.reservationDate}</span>
                            <span className="text-[11px] text-[#D9A92E] font-semibold">{res.reservationTime}</span>
                          </td>
                          <td className="py-3 px-4 font-bold">{res.guests} Pax</td>
                          <td className="py-3 px-4 text-[#C7C0B4]">{res.seatingPreference}</td>
                          <td className="py-3 px-4">
                            <select
                              value={res.status}
                              onChange={(e) => handleUpdateReservationStatus(res._id, e.target.value)}
                              className={`text-[11px] font-bold rounded px-2 py-1 border bg-[#1C160F] [color-scheme:dark] ${
                                res.status === 'Confirmed'
                                  ? 'text-emerald-400 border-emerald-500/50'
                                  : res.status === 'Cancelled'
                                  ? 'text-rose-400 border-rose-500/50'
                                  : 'text-amber-400 border-amber-500/50'
                              }`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Cancelled">Cancelled</option>
                              <option value="Completed">Completed</option>
                            </select>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => handleDeleteReservation(res._id)}
                              className="p-1.5 text-[#8F877C] hover:text-rose-400 hover:bg-rose-500/10 rounded"
                              title="Delete Record"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 5: GALLERY ================= */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {galleryImages.map((img) => (
                <div
                  key={img._id}
                  className="bg-[#15110C] rounded-2xl border border-[#55401C] overflow-hidden group flex flex-col justify-between"
                >
                  <div className="relative aspect-square">
                    <img src={img.imageUrl} alt={img.title} className="w-full h-full object-cover" />
                    <button
                      onClick={() => handleDeleteGalleryImage(img._id)}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-black/80 text-rose-400 hover:bg-rose-600 hover:text-white transition-colors"
                      title="Delete Image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="p-3">
                    <span className="text-[10px] text-[#D9A92E] uppercase font-bold block">{img.category}</span>
                    <h4 className="font-serif text-xs font-bold text-white truncate">{img.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 6: ENQUIRIES ================= */}
        {activeTab === 'enquiries' && (
          <div className="bg-[#15110C] rounded-2xl border border-[#55401C] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#1C160F] text-[#C7C0B4] uppercase tracking-wider text-[11px] border-b border-[#55401C]">
                  <tr>
                    <th className="py-3 px-4">Contact Person</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Message</th>
                    <th className="py-3 px-4">Date Submitted</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#55401C]/40 text-white/90">
                  {contacts.map((c) => (
                    <tr key={c._id} className="hover:bg-[#1A140E]">
                      <td className="py-3 px-4">
                        <strong className="block text-white">{c.fullName}</strong>
                        <span className="text-[11px] text-[#8F877C]">{c.email} • {c.phone}</span>
                      </td>
                      <td className="py-3 px-4 uppercase text-[#D9A92E] font-bold text-[10px]">
                        {c.type}
                      </td>
                      <td className="py-3 px-4 max-w-xs">
                        <p className="text-xs text-[#C7C0B4] line-clamp-2">{c.message}</p>
                        {c.guestCount && (
                          <span className="text-[10px] text-[#F5D36D] block mt-1">
                            Guests: {c.guestCount} | Event Date: {c.eventDate || 'TBD'}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-[#8F877C]">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={c.status}
                          onChange={(e) => handleUpdateContactStatus(c._id, e.target.value)}
                          className="bg-[#1C160F] border border-[#55401C] rounded px-2 py-1 text-[11px] text-white [color-scheme:dark]"
                        >
                          <option value="new">New</option>
                          <option value="in_progress">In Progress</option>
                          <option value="replied">Replied</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleDeleteContact(c._id)}
                          className="p-1.5 text-[#8F877C] hover:text-rose-400 hover:bg-rose-500/10 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= TAB 7: ADMIN SETTINGS ================= */}
        {activeTab === 'settings' && (
          <div className="max-w-xl bg-[#15110C] rounded-2xl border border-[#55401C] p-6 sm:p-8">
            <div className="mb-6">
              <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                <Settings className="w-5 h-5 text-[#D9A92E]" />
                <span>Admin Account Settings</span>
              </h3>
              <p className="text-xs text-[#C7C0B4] mt-1">
                Apna admin email ID ya password update karne ke liye current password enter karein.
              </p>
            </div>

            <form onSubmit={handleUpdateAdminSettings} className="space-y-4">
              {settingsStatus.message && (
                <div
                  className={`p-3 rounded-xl text-xs flex items-center gap-2 border ${
                    settingsStatus.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                  }`}
                >
                  {settingsStatus.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  )}
                  <span>{settingsStatus.message}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">Admin Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#8F877C] absolute left-3.5 top-2.5" />
                  <input
                    type="text"
                    required
                    value={settingsForm.name}
                    onChange={(e) => setSettingsForm({ ...settingsForm, name: e.target.value })}
                    className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl py-2 pl-10 pr-3 text-xs text-white focus:border-[#D9A92E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">Admin Email ID *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#8F877C] absolute left-3.5 top-2.5" />
                  <input
                    type="email"
                    required
                    value={settingsForm.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                    placeholder="Enter new email address"
                    className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl py-2 pl-10 pr-3 text-xs text-white focus:border-[#D9A92E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[#55401C]/60">
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                  Current Password * <span className="text-[10px] text-[#8F877C]">(Required to change email or password)</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#8F877C] absolute left-3.5 top-2.5" />
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={settingsForm.currentPassword}
                    onChange={(e) => setSettingsForm({ ...settingsForm, currentPassword: e.target.value })}
                    placeholder="Enter current password"
                    className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl py-2 pl-10 pr-10 text-xs text-white focus:border-[#D9A92E] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword((prev) => !prev)}
                    aria-label={showCurrentPassword ? 'Hide current password' : 'Show current password'}
                    className="absolute right-3 top-2 p-0.5 text-[#8F877C] hover:text-[#D9A92E] transition-colors"
                  >
                    {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">
                    New Password <span className="text-[10px] text-[#8F877C]">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8F877C] absolute left-3.5 top-2.5" />
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      minLength={6}
                      value={settingsForm.newPassword}
                      onChange={(e) => setSettingsForm({ ...settingsForm, newPassword: e.target.value })}
                      placeholder="Min 6 characters"
                      className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl py-2 pl-10 pr-10 text-xs text-white focus:border-[#D9A92E] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((prev) => !prev)}
                      aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
                      className="absolute right-3 top-2 p-0.5 text-[#8F877C] hover:text-[#D9A92E] transition-colors"
                    >
                      {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">Confirm New Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8F877C] absolute left-3.5 top-2.5" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      minLength={6}
                      value={settingsForm.confirmPassword}
                      onChange={(e) => setSettingsForm({ ...settingsForm, confirmPassword: e.target.value })}
                      placeholder="Re-enter new password"
                      className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl py-2 pl-10 pr-10 text-xs text-white focus:border-[#D9A92E] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                      className="absolute right-3 top-2 p-0.5 text-[#8F877C] hover:text-[#D9A92E] transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <Button type="submit" variant="primary" size="sm" loading={savingSettings}>
                  Save Changes
                </Button>
              </div>
            </form>
          </div>
        )}

      </main>

      {/* ================= MODAL: ADD / EDIT MENU ITEM ================= */}
      {showAddMenuModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#15110C] border border-[#D9A92E] rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6">
            <h3 className="font-serif text-xl font-bold text-white mb-4">
              {editingMenuItem ? 'Edit Menu Item' : 'Add New Menu Item'}
            </h3>

            <form onSubmit={handleSaveMenuItem} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1">Dish Name *</label>
                <input
                  type="text"
                  required
                  value={menuFormData.name}
                  onChange={(e) => setMenuFormData({ ...menuFormData, name: e.target.value })}
                  placeholder="e.g. Royal Paneer Tikka"
                  className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl py-2 px-3 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#C7C0B4] mb-1">Category *</label>
                  <select
                    value={menuFormData.category}
                    onChange={(e) => setMenuFormData({ ...menuFormData, category: e.target.value })}
                    className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl py-2 px-3 text-xs text-white [color-scheme:dark]"
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#C7C0B4] mb-1">Price in INR (₹) *</label>
                  <input
                    type="number"
                    required
                    value={menuFormData.price}
                    onChange={(e) => setMenuFormData({ ...menuFormData, price: e.target.value })}
                    className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl py-2 px-3 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">Food Image *</label>
                {menuFormData.image ? (
                  <div className="relative rounded-xl overflow-hidden border border-[#55401C] bg-[#1C160F]">
                    <img
                      src={menuFormData.image}
                      alt="Selected food preview"
                      className="w-full h-36 object-cover"
                    />
                    <label className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/80 border border-[#D9A92E]/60 text-[#F5D36D] text-xs font-medium cursor-pointer hover:bg-black transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploadingImage ? 'Uploading...' : 'Change Photo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        disabled={uploadingImage}
                        className="hidden"
                        onChange={(e) => handleFileUpload(e.target.files?.[0], 'menu')}
                      />
                    </label>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center gap-2 py-5 px-4 rounded-xl bg-[#1C160F] border border-dashed border-[#D9A92E]/50 text-[#F5D36D] cursor-pointer hover:bg-[#D9A92E]/10 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-[#221B13] border border-[#D9A92E]/30 flex items-center justify-center">
                      {uploadingImage ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <ImageIcon className="w-4 h-4" />
                      )}
                    </div>
                    <span className="text-xs font-medium">
                      {uploadingImage ? 'Uploading photo...' : 'Choose Photo from Device / Gallery'}
                    </span>
                    <span className="text-[11px] text-[#9A9285]">
                      JPG, PNG, WEBP (Max 5MB)
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploadingImage}
                      className="hidden"
                      onChange={(e) => handleFileUpload(e.target.files?.[0], 'menu')}
                    />
                  </label>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1">Description *</label>
                <textarea
                  rows="3"
                  required
                  value={menuFormData.description}
                  onChange={(e) => setMenuFormData({ ...menuFormData, description: e.target.value })}
                  className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl p-3 text-xs text-white"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1">Key Ingredients (comma separated)</label>
                <input
                  type="text"
                  value={menuFormData.ingredients}
                  onChange={(e) => setMenuFormData({ ...menuFormData, ingredients: e.target.value })}
                  placeholder="Paneer, Cashew, Saffron, Garlic"
                  className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl py-2 px-3 text-xs text-white"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={menuFormData.isVeg}
                    onChange={(e) => setMenuFormData({ ...menuFormData, isVeg: e.target.checked })}
                    className="rounded bg-[#1C160F] border-[#55401C] text-[#D9A92E]"
                  />
                  <span>Vegetarian</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={menuFormData.isBestseller}
                    onChange={(e) => setMenuFormData({ ...menuFormData, isBestseller: e.target.checked })}
                    className="rounded bg-[#1C160F] border-[#55401C] text-[#D9A92E]"
                  />
                  <span>Bestseller Badge</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#55401C]">
                <button
                  type="button"
                  onClick={() => setShowAddMenuModal(false)}
                  className="px-4 py-2 rounded-full border border-[#55401C] text-xs text-[#C7C0B4]"
                >
                  Cancel
                </button>
                <Button type="submit" variant="primary" size="sm" disabled={uploadingImage}>
                  {uploadingImage ? 'Uploading...' : editingMenuItem ? 'Update Item' : 'Create Item'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: ADD GALLERY PHOTO ================= */}
      {showAddGalleryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#15110C] border border-[#D9A92E] rounded-2xl w-full max-w-md p-6">
            <h3 className="font-serif text-xl font-bold text-white mb-4">
              Add Photo to Gallery
            </h3>
            <form onSubmit={handleAddGalleryImage} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={galleryFormData.title}
                  onChange={(e) => setGalleryFormData({ ...galleryFormData, title: e.target.value })}
                  placeholder="e.g. Royal Candlelit Dining"
                  className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl py-2 px-3 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1">Category *</label>
                <select
                  value={galleryFormData.category}
                  onChange={(e) => setGalleryFormData({ ...galleryFormData, category: e.target.value })}
                  className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl py-2 px-3 text-xs text-white [color-scheme:dark]"
                >
                  <option value="Restaurant Interior">Restaurant Interior</option>
                  <option value="Food Photography">Food Photography</option>
                  <option value="Special Dishes">Special Dishes</option>
                  <option value="Events & Celebrations">Events & Celebrations</option>
                  <option value="Customer Moments">Customer Moments</option>
                  <option value="Kitchen & Chefs">Kitchen & Chefs</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1.5">Photo *</label>
                {galleryFormData.imageUrl ? (
                  <div className="relative rounded-xl overflow-hidden border border-[#55401C] bg-[#1C160F]">
                    <img
                      src={galleryFormData.imageUrl}
                      alt="Selected preview"
                      className="w-full h-40 object-cover"
                    />
                    <label className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/80 border border-[#D9A92E]/60 text-[#F5D36D] text-xs font-medium cursor-pointer hover:bg-black transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploadingImage ? 'Uploading...' : 'Change Photo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        disabled={uploadingImage}
                        className="hidden"
                        onChange={(e) => handleFileUpload(e.target.files?.[0], 'gallery')}
                      />
                    </label>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center gap-2 py-6 px-4 rounded-xl bg-[#1C160F] border border-dashed border-[#D9A92E]/50 text-[#F5D36D] cursor-pointer hover:bg-[#D9A92E]/10 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-[#221B13] border border-[#D9A92E]/30 flex items-center justify-center">
                      {uploadingImage ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <ImageIcon className="w-4 h-4" />
                      )}
                    </div>
                    <span className="text-xs font-medium">
                      {uploadingImage ? 'Uploading photo...' : 'Choose Photo from Device / Gallery'}
                    </span>
                    <span className="text-[11px] text-[#9A9285]">
                      JPG, PNG, WEBP (Max 5MB)
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploadingImage}
                      className="hidden"
                      onChange={(e) => handleFileUpload(e.target.files?.[0], 'gallery')}
                    />
                  </label>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C7C0B4] mb-1">Caption</label>
                <textarea
                  rows="2"
                  value={galleryFormData.caption}
                  onChange={(e) => setGalleryFormData({ ...galleryFormData, caption: e.target.value })}
                  className="w-full bg-[#1C160F] border border-[#55401C] rounded-xl p-3 text-xs text-white"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#55401C]">
                <button
                  type="button"
                  onClick={() => setShowAddGalleryModal(false)}
                  className="px-4 py-2 rounded-full border border-[#55401C] text-xs text-[#C7C0B4]"
                >
                  Cancel
                </button>
                <Button type="submit" variant="primary" size="sm" disabled={uploadingImage}>
                  {uploadingImage ? 'Uploading...' : 'Upload Photo'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
