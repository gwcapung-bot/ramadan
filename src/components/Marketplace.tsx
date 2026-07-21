/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Filter,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  X,
  Check,
  Award,
  ChevronRight,
  TrendingDown,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Truck
} from "lucide-react";
import { Product, CartItem, OrderDetails } from "../types";
import { PRODUCTS } from "../data/mockData";

interface MarketplaceProps {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
}

const CATEGORIES = [
  "Semua",
  "Perlengkapan Ibadah",
  "Makanan & Takjil",
  "Buku & Media",
  "Hampers Lebaran",
  "Infaq & Qurban"
] as const;

export default function Marketplace({ cart, setCart }: MarketplaceProps) {
  // Filters & Search
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [showPromoOnly, setShowPromoOnly] = useState(false);

  // Cart Drawer & Checkout Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [recentOrderNumber, setRecentOrderNumber] = useState("");

  // Product detail popup modal
  const [selectedProductDetails, setSelectedProductDetails] = useState<Product | null>(null);

  // Checkout inputs
  const [shippingDetails, setShippingDetails] = useState<OrderDetails>({
    fullName: "",
    phone: "",
    address: "",
    paymentMethod: "M-Banking Syariah (BSI)",
    shippingMethod: "Reguler Kilat (2-3 Hari)"
  });

  // Calculate cart metrics
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingCost = cartSubtotal > 150000 || cartSubtotal === 0 ? 0 : 15000;
  const totalWeightGram = cart.length * 500; // Mock 500g per item
  const cartTotal = cartSubtotal + shippingCost;

  // Sync cart into LocalStorage
  useEffect(() => {
    localStorage.setItem("ramadana_cart", JSON.stringify(cart));
  }, [cart]);

  // Cart operations
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(product.stock, item.quantity + 1) }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: Math.max(1, Math.min(item.product.stock, newQty)) };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingDetails.fullName || !shippingDetails.phone || !shippingDetails.address) {
      alert("Mohon lengkapi semua data pengiriman!");
      return;
    }

    // Generate random order number
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const orderNo = `RMDN-2026-${randomNum}`;
    setRecentOrderNumber(orderNo);

    setIsCheckoutOpen(false);
    setIsSuccessOpen(true);
  };

  const finalizeOrder = () => {
    // Clear cart and close modal
    setCart([]);
    setIsSuccessOpen(false);
    setIsCartOpen(false);
    setShippingDetails({
      fullName: "",
      phone: "",
      address: "",
      paymentMethod: "M-Banking Syariah (BSI)",
      shippingMethod: "Reguler Kilat (2-3 Hari)"
    });
  };

  // Filter products
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === "Semua" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPromo = !showPromoOnly || product.isPromo;
    return matchesCategory && matchesSearch && matchesPromo;
  });

  return (
    <div className="space-y-6">
      {/* SECTION HEADER & CART BUTTON */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-emerald-950 dark:text-gold flex items-center gap-2 font-display">
            <Sparkles className="text-gold animate-spin" style={{ animationDuration: '6s' }} />
            Marketplace Islami Ramadana
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Penuhi kebutuhan sahur, buka puasa, ibadah harian, hingga sedekah & Qurban Anda.
          </p>
        </div>

        {/* Float/Inline Cart Button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex items-center gap-2 bg-emerald-800 border border-gold/20 hover:bg-emerald-900 transition text-white px-5 py-2.5 rounded-2xl font-semibold shadow-lg text-sm w-full sm:w-auto justify-center"
          id="cart-drawer-btn"
        >
          <ShoppingCart size={18} />
          <span>Keranjang Belanja</span>
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-gold text-emerald-950 font-black text-xs w-6 h-6 rounded-full flex items-center justify-center border-2 border-white dark:border-[#061F13] animate-bounce">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          )}
        </button>
      </div>

      {/* FILTERS & SEARCH */}
      <div className="bg-white dark:bg-emerald-950/40 rounded-3xl p-5 border border-slate-100 dark:border-emerald-900/30 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search box */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Cari kurma, sajadah, mukena, parcel Lebaran..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-emerald-900/10 border border-gray-200 dark:border-emerald-900/30 rounded-2xl text-xs focus:outline-none focus:ring-1 focus:ring-gold text-gray-900 dark:text-gray-100"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="search-product-input"
            />
          </div>

          {/* Promo filter checkbox */}
          <button
            onClick={() => setShowPromoOnly(!showPromoOnly)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-semibold flex items-center gap-2 border transition ${
              showPromoOnly
                ? "bg-gold/15 border-gold/30 text-gold font-bold"
                : "bg-white dark:bg-emerald-900/10 border-gray-200 dark:border-emerald-900/20 text-gray-600 dark:text-gray-300 hover:bg-gray-50"
            }`}
            id="toggle-promo-filter-btn"
          >
            <TrendingDown size={16} />
            <span>Hanya Promo / Diskon</span>
          </button>
        </div>

        {/* Category Carousel Scroll */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition whitespace-nowrap border shrink-0 ${
                selectedCategory === category
                  ? "bg-emerald-800 border-emerald-800 text-white font-bold"
                  : "bg-white dark:bg-emerald-900/10 border-gray-100 dark:border-emerald-900/20 text-gray-500 dark:text-gray-400 hover:bg-gray-50 hover:border-gray-200"
              }`}
              id={`category-filter-btn-${category.replace(/\s+/g, '-').toLowerCase()}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="group bg-white dark:bg-emerald-950/40 rounded-3xl border border-gray-100 dark:border-emerald-900/20 hover:border-gold/30 transition duration-300 shadow-sm hover:shadow-xl overflow-hidden flex flex-col justify-between"
          >
            {/* Image banner with promo badge */}
            <div className="relative h-48 bg-gray-50 overflow-hidden shrink-0">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                referrerPolicy="no-referrer"
              />
              {product.isPromo && product.discount && (
                <div className="absolute top-3 left-3 bg-red-500 text-white font-extrabold text-[10px] px-2 py-1 rounded-lg shadow-md flex items-center gap-0.5 uppercase tracking-wide animate-pulse">
                  <TrendingDown size={10} />
                  <span>Diskon {product.discount}%</span>
                </div>
              )}
              {product.stock <= 5 && (
                <div className="absolute top-3 right-3 bg-gold text-emerald-950 font-bold text-[9px] px-2 py-1 rounded-lg shadow">
                  Sisa {product.stock} pcs!
                </div>
              )}
            </div>

            {/* Product description area */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/30 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  {product.category}
                </span>
                <h4
                  onClick={() => setSelectedProductDetails(product)}
                  className="text-sm font-bold text-gray-950 dark:text-white mt-2.5 line-clamp-2 hover:text-gold transition cursor-pointer"
                >
                  {product.name}
                </h4>
                <div className="flex items-center gap-1.5 mt-1.5">
                  <span className="text-xs text-gold font-bold">★ {product.rating.toFixed(1)}</span>
                  <span className="text-[10px] text-gray-400 dark:text-gray-450">({product.reviewCount} ulasan)</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">
                  {product.description}
                </p>
              </div>

              {/* Price & Action */}
              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-emerald-900/30 flex items-center justify-between">
                <div>
                  {product.originalPrice && (
                    <span className="text-[10px] text-gray-400 line-through block leading-none mb-0.5">
                      Rp {product.originalPrice.toLocaleString("id-ID")}
                    </span>
                  )}
                  <span className="text-base font-black text-emerald-900 dark:text-gold leading-none">
                    Rp {product.price.toLocaleString("id-ID")}
                  </span>
                </div>

                <button
                  onClick={() => addToCart(product)}
                  className="p-2.5 bg-gold/10 hover:bg-gold border border-gold/20 text-gold hover:text-emerald-950 rounded-xl transition"
                  title="Tambah ke Keranjang"
                  id={`add-to-cart-btn-${product.id}`}
                >
                  <ShoppingCart size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <div className="col-span-full text-center py-12 bg-white rounded-3xl border border-dashed border-gray-200">
            <ShoppingCart size={32} className="mx-auto text-gray-300 mb-2" />
            <p className="text-sm text-gray-500 font-semibold">Produk tidak ditemukan</p>
            <p className="text-xs text-gray-400">Cobalah kata kunci lain atau pilih kategori berbeda.</p>
          </div>
        )}
      </div>

      {/* MODAL: CART DRAWER SIDE-PANEL (GLASSMORPHISM OVERLAY) */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex justify-end z-50">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between overflow-hidden border-l border-emerald-50"
            >
              {/* Header */}
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-emerald-900 to-teal-950 text-white">
                <div className="flex items-center gap-2">
                  <ShoppingCart size={20} className="text-amber-400" />
                  <h3 className="text-base font-bold">Keranjang Belanja</h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 bg-white/10 hover:bg-white/20 rounded-xl transition text-white font-bold text-sm"
                  id="close-cart-drawer-btn"
                >
                  ✕
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 p-3 rounded-2xl border border-gray-50 bg-gray-50/50 hover:bg-emerald-50/10 transition"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-xl object-cover border shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-gray-900 truncate">
                          {item.product.name}
                        </h4>
                        <span className="text-[10px] text-gray-400 block capitalize">
                          {item.product.category}
                        </span>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-xs font-extrabold text-emerald-950 font-mono">
                          Rp {(item.product.price * item.quantity).toLocaleString("id-ID")}
                        </span>
                        
                        {/* Quantity adjusters */}
                        <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-200 px-1.5 py-0.5">
                          <button
                            onClick={() => updateQuantity(item.product.id, -1)}
                            className="p-1 text-gray-500 hover:bg-gray-100 rounded"
                            id={`qty-minus-${item.product.id}`}
                          >
                            <Minus size={10} />
                          </button>
                          <span className="text-xs font-bold font-mono w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, 1)}
                            className="p-1 text-gray-500 hover:bg-gray-100 rounded"
                            id={`qty-plus-${item.product.id}`}
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-2 text-gray-300 hover:text-red-600 rounded-xl transition self-start"
                      title="Hapus dari Keranjang"
                      id={`cart-delete-item-${item.product.id}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}

                {cart.length === 0 && (
                  <div className="text-center py-16 text-gray-400">
                    <ShoppingCart size={40} className="mx-auto mb-2 text-gray-300" />
                    <p className="text-sm font-semibold">Keranjang masih kosong</p>
                    <p className="text-xs">Mari cari dan tambahkan produk kebutuhan Ramadhan.</p>
                  </div>
                )}
              </div>

              {/* Total Calculation & Checkout Button */}
              <div className="p-5 border-t border-gray-100 bg-gray-50/80 space-y-3 shrink-0">
                <div className="space-y-1.5 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Subtotal Produk:</span>
                    <span className="font-mono font-semibold">
                      Rp {cartSubtotal.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1">
                      Ongkos Kirim:
                      {cartSubtotal > 150000 && (
                        <span className="text-[8px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-black">
                          FREE SHIPPING
                        </span>
                      )}
                    </span>
                    <span className="font-mono font-semibold">
                      Rp {shippingCost.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Perkiraan Berat:</span>
                    <span className="font-mono">~{totalWeightGram} gram</span>
                  </div>
                </div>

                <div className="border-t border-gray-200/50 pt-2 flex justify-between items-center text-sm">
                  <span className="font-bold text-gray-900">Total Pembayaran:</span>
                  <span className="text-lg font-black text-emerald-950 font-mono">
                    Rp {cartTotal.toLocaleString("id-ID")}
                  </span>
                </div>

                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  disabled={cart.length === 0}
                  className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition shadow-md disabled:opacity-50 disabled:pointer-events-none mt-2"
                  id="checkout-trigger-btn"
                >
                  <span>Lanjut Ke Pembayaran</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: CHECKOUT FORM */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[60] p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-emerald-50 flex flex-col max-h-[90vh]"
            >
              {/* Checkout Header */}
              <div className="bg-gradient-to-r from-emerald-900 to-teal-950 p-5 text-white shrink-0 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={20} className="text-amber-400" />
                  <h3 className="text-base font-bold">Secure Checkout</h3>
                </div>
                <button
                  onClick={() => setIsCheckoutOpen(false)}
                  className="text-white hover:text-gray-300 font-bold"
                  id="close-checkout-form-btn"
                >
                  ✕
                </button>
              </div>

              {/* Checkout Form Body */}
              <form onSubmit={handleCheckoutSubmit} className="p-6 overflow-y-auto space-y-4 flex-1">
                <div>
                  <label className="text-[11px] font-bold text-gray-700 block mb-1 uppercase tracking-wide">
                    Nama Lengkap Penerima / Donatur:
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Muhammad Yusuf"
                    className="w-full text-xs p-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    value={shippingDetails.fullName}
                    onChange={(e) =>
                      setShippingDetails({ ...shippingDetails, fullName: e.target.value })
                    }
                    id="checkout-fullname"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-gray-700 block mb-1 uppercase tracking-wide">
                    Nomor WhatsApp Aktif (Untuk Update Resi):
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Contoh: 081234567890"
                    className="w-full text-xs p-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                    value={shippingDetails.phone}
                    onChange={(e) =>
                      setShippingDetails({ ...shippingDetails, phone: e.target.value })
                    }
                    id="checkout-phone"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-gray-700 block mb-1 uppercase tracking-wide">
                    Alamat Pengiriman Lengkap:
                  </label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Sebutkan jalan, nomor rumah, RT/RW, Kelurahan, Kecamatan, Kota & Kode Pos..."
                    className="w-full text-xs p-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    value={shippingDetails.address}
                    onChange={(e) =>
                      setShippingDetails({ ...shippingDetails, address: e.target.value })
                    }
                    id="checkout-address"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Shipping Method */}
                  <div>
                    <label className="text-[11px] font-bold text-gray-700 block mb-1 uppercase tracking-wide">
                      Metode Kurir / Pengiriman:
                    </label>
                    <select
                      className="w-full text-xs p-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none"
                      value={shippingDetails.shippingMethod}
                      onChange={(e) =>
                        setShippingDetails({ ...shippingDetails, shippingMethod: e.target.value })
                      }
                      id="checkout-shipping-method"
                    >
                      <option value="Reguler Kilat (2-3 Hari)">Reguler Kilat (2-3 Hari)</option>
                      <option value="Kargo Cargo (3-5 Hari)">Kargo Cargo (3-5 Hari)</option>
                      <option value="Sameday / Instant (Kurir Takjil)">Sameday / Instant</option>
                      <option value="Distribusi Mitra (Khusus Sedekah/Infaq)">Distribusi Mitra (Infaq)</option>
                    </select>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <label className="text-[11px] font-bold text-gray-700 block mb-1 uppercase tracking-wide">
                      Pilihan Pembayaran Syariah:
                    </label>
                    <select
                      className="w-full text-xs p-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none"
                      value={shippingDetails.paymentMethod}
                      onChange={(e) =>
                        setShippingDetails({ ...shippingDetails, paymentMethod: e.target.value })
                      }
                      id="checkout-payment-method"
                    >
                      <option value="M-Banking Syariah (BSI)">M-Banking Syariah (BSI)</option>
                      <option value="GoPay / OVO / ShopeePay">GoPay / OVO / ShopeePay</option>
                      <option value="Virtual Account Bank Muamalat">Virtual Account Muamalat</option>
                      <option value="Bayar di Tempat (COD)">Bayar di Tempat (COD)</option>
                    </select>
                  </div>
                </div>

                {/* Secure Seal */}
                <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-2xl flex items-center gap-2.5 mt-2">
                  <ShieldCheck className="text-emerald-800" size={20} />
                  <p className="text-[10px] text-emerald-900 leading-normal font-medium">
                    Transaksi diproses menggunakan sistem enkripsi ramah syariah. Tidak ada biaya riba tersembunyi.
                  </p>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-2xl transition shadow-md mt-4 text-xs"
                  id="checkout-submit-btn"
                >
                  Konfirmasi Pembayaran Rp {cartTotal.toLocaleString("id-ID")}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: SUCCESS SCREEN / RECEIPT INVOICE */}
      <AnimatePresence>
        {isSuccessOpen && (
          <div className="fixed inset-0 bg-black/65 backdrop-blur-sm flex items-center justify-center z-[70] p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-amber-150 flex flex-col"
            >
              <div className="bg-emerald-900 p-6 text-white text-center space-y-2 relative shrink-0">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-400/5 rounded-full blur-xl pointer-events-none" />
                <div className="w-12 h-12 bg-amber-400 text-emerald-950 font-bold rounded-full flex items-center justify-center mx-auto text-xl shadow-lg border-2 border-white animate-bounce">
                  ✓
                </div>
                <h3 className="text-lg font-extrabold tracking-wide uppercase font-sans">
                  PESANAN DITERIMA!
                </h3>
                <p className="text-[11px] text-emerald-200">
                  Semoga berkah menyertai transaksi Ramadhan Anda
                </p>
              </div>

              {/* Receipt Area */}
              <div className="p-6 bg-amber-50/20 space-y-4 text-xs">
                {/* Order Details */}
                <div className="border-b border-dashed border-gray-200 pb-3 space-y-1.5 text-gray-700">
                  <div className="flex justify-between">
                    <span>Nomor Pesanan:</span>
                    <span className="font-mono font-black text-gray-900">{recentOrderNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Nama Pelanggan:</span>
                    <span className="font-bold text-gray-900">{shippingDetails.fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Nomor Telepon:</span>
                    <span className="font-mono">{shippingDetails.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Metode Pengiriman:</span>
                    <span>{shippingDetails.shippingMethod}</span>
                  </div>
                </div>

                {/* Items Summary list */}
                <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex justify-between text-gray-600">
                      <span className="truncate pr-4 flex-1">
                        {item.product.name} <span className="font-bold font-mono text-[10px]">x{item.quantity}</span>
                      </span>
                      <span className="font-mono font-semibold shrink-0">
                        Rp {(item.product.price * item.quantity).toLocaleString("id-ID")}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Total Payment details */}
                <div className="border-t border-dashed border-gray-200 pt-3 space-y-1.5 font-semibold text-gray-800">
                  <div className="flex justify-between text-gray-500 font-normal">
                    <span>Biaya Ongkos Kirim:</span>
                    <span className="font-mono">Rp {shippingCost.toLocaleString("id-ID")}</span>
                  </div>
                  <div className="flex justify-between text-base font-black text-emerald-950 border-t border-gray-150 pt-2">
                    <span>Total Tagihan:</span>
                    <span className="font-mono">Rp {cartTotal.toLocaleString("id-ID")}</span>
                  </div>
                </div>

                {/* Bank account info */}
                {shippingDetails.paymentMethod.includes("BSI") && (
                  <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 space-y-2">
                    <p className="text-[10px] text-emerald-900 font-bold uppercase tracking-wider">
                      REKENING TRANSFER BANK SYARIAH INDONESIA (BSI):
                    </p>
                    <div className="flex justify-between items-center font-mono font-bold text-emerald-950 text-sm">
                      <span>7788-9900-11 (A.N. RAMADANA CORP)</span>
                    </div>
                    <p className="text-[9px] text-emerald-700/80 leading-normal">
                      Silakan selesaikan transfer lalu upload bukti pembayaran ke WhatsApp Admin. Pesanan Anda diproses secepatnya!
                    </p>
                  </div>
                )}
              </div>

              {/* Action */}
              <div className="p-5 border-t border-gray-100 flex gap-3 shrink-0">
                <button
                  onClick={() => {
                    const waText = encodeURIComponent(
                      `Assalamu'alaikum Admin Ramadana, saya ingin mengonfirmasi pesanan ${recentOrderNumber} sebesar Rp ${cartTotal.toLocaleString("id-ID")} atas nama ${shippingDetails.fullName}.`
                    );
                    window.open(`https://wa.me/628123456789?text=${waText}`, "_blank");
                  }}
                  className="flex-1 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-2xl text-xs text-center transition shadow"
                  id="wa-confirm-btn"
                >
                  Konfirmasi WhatsApp
                </button>
                <button
                  onClick={finalizeOrder}
                  className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-2xl text-xs transition"
                  id="receipt-close-btn"
                >
                  Selesai
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: PRODUCT DETAILS MODAL VIEW */}
      <AnimatePresence>
        {selectedProductDetails && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-emerald-100 flex flex-col"
            >
              {/* Image banner with close button */}
              <div className="relative h-56 bg-gray-100">
                <img
                  src={selectedProductDetails.image}
                  alt={selectedProductDetails.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setSelectedProductDetails(null)}
                  className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 p-2 rounded-full transition text-white text-xs font-bold"
                  id="close-product-details-btn"
                >
                  ✕
                </button>
              </div>

              {/* Detail Contents */}
              <div className="p-6 space-y-4">
                <div>
                  <span className="text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                    {selectedProductDetails.category}
                  </span>
                  <h3 className="text-lg font-bold text-gray-950 mt-2">
                    {selectedProductDetails.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="text-xs text-amber-500 font-bold">★ {selectedProductDetails.rating.toFixed(1)}</span>
                    <span className="text-xs text-gray-400">({selectedProductDetails.reviewCount} ulasan)</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide">Deskripsi Produk:</h4>
                  <p className="text-xs text-gray-600 leading-relaxed mt-1.5">
                    {selectedProductDetails.description}
                  </p>
                </div>

                <div className="flex justify-between items-center bg-gray-50 p-3.5 rounded-2xl border border-gray-100">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase block">Harga Terbaik:</span>
                    <span className="text-lg font-black text-emerald-950 font-mono">
                      Rp {selectedProductDetails.price.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase block text-right">Stok Tersedia:</span>
                    <span className="text-xs font-bold text-gray-700 block text-right">
                      {selectedProductDetails.stock} barang
                    </span>
                  </div>
                </div>

                {/* Add to Cart in modal */}
                <button
                  onClick={() => {
                    addToCart(selectedProductDetails);
                    setSelectedProductDetails(null);
                  }}
                  className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-2xl transition shadow flex items-center justify-center gap-2"
                  id="modal-add-to-cart-action-btn"
                >
                  <ShoppingCart size={16} />
                  <span>Tambahkan Ke Keranjang Belanja</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
