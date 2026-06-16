import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Truck, Shield, Check, Loader2, AlertCircle, Lock, Award, RefreshCw, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

export function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { user, customer } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank' | 'jazzcash' | 'easypaisa'>('cod');

  const [shippingInfo, setShippingInfo] = useState({
    full_name: customer?.full_name || '',
    email: customer?.email || '',
    phone: customer?.phone || '',
    address_line_1: '',
    address_line_2: '',
    city: '',
    state: '',
    postal_code: '',
    country: 'Pakistan'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const shippingCost = shippingMethod === 'express' ? 350 : subtotal >= 5000 ? 0 : 150;
  const codFee = paymentMethod === 'cod' ? 50 : 0;
  const total = subtotal - discount + shippingCost + codFee;

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!shippingInfo.full_name) newErrors.full_name = 'Required';
    if (!shippingInfo.email) newErrors.email = 'Required';
    if (!shippingInfo.phone) newErrors.phone = 'Required';
    if (!shippingInfo.address_line_1) newErrors.address_line_1 = 'Required';
    if (!shippingInfo.city) newErrors.city = 'Required';
    if (!shippingInfo.postal_code) newErrors.postal_code = 'Required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponError('');

    try {
      const { data: coupon, error } = await supabase
        .from('coupons')
        .select('*')
        .eq('code', couponCode.toUpperCase())
        .eq('is_active', true)
        .single();

      if (error || !coupon) {
        setCouponError('Invalid coupon code');
        return;
      }

      if (coupon.valid_until && new Date(coupon.valid_until) < new Date()) {
        setCouponError('This coupon has expired');
        return;
      }

      if (coupon.min_order_amount && subtotal < coupon.min_order_amount) {
        setCouponError(`Minimum order amount is PKR ${coupon.min_order_amount}`);
        return;
      }

      if (coupon.usage_limit && coupon.used_count >= coupon.usage_limit) {
        setCouponError('This coupon has been fully redeemed');
        return;
      }

      let discountAmount = 0;
      if (coupon.type === 'percentage') {
        discountAmount = (subtotal * coupon.value) / 100;
        if (coupon.max_discount) {
          discountAmount = Math.min(discountAmount, coupon.max_discount);
        }
      } else {
        discountAmount = coupon.value;
      }

      setDiscount(discountAmount);
    } catch {
      setCouponError('Error applying coupon');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (validateStep1()) {
        setStep(2);
      }
      return;
    }

    setLoading(true);

    try {
      const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}`;

      const { error } = await supabase
        .from('orders')
        .insert([{
          order_number: orderNumber,
          customer_id: user?.id || null,
          status: 'pending',
          subtotal,
          discount,
          shipping: shippingCost,
          tax: 0,
          total,
          coupon_code: couponCode || null,
          shipping_address: shippingInfo,
          payment_method: paymentMethod,
          payment_status: 'pending'
        }]);

      if (!error) {
        clearCart();
        navigate('/order-success', { state: { orderNumber, total } });
      }
    } catch {
      // Handle error
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-brand-charcoal flex items-center justify-center">
            <Truck className="w-10 h-10 text-gray-500" />
          </div>
          <h1 className="text-3xl font-serif mb-4">Your Cart is Empty</h1>
          <p className="text-gray-400 mb-8">Add some products before checking out.</p>
          <Link to="/shop" className="btn-primary">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <h1 className="text-3xl font-serif mb-8">Checkout</h1>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="flex items-center gap-3 p-4 bg-brand-charcoal rounded-lg border border-brand-gray">
            <Lock className="w-6 h-6 text-gold-500" />
            <div>
              <p className="text-sm font-medium">Secure Payment</p>
              <p className="text-xs text-gray-500">SSL Encrypted</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-brand-charcoal rounded-lg border border-brand-gray">
            <Truck className="w-6 h-6 text-gold-500" />
            <div>
              <p className="text-sm font-medium">Free Shipping</p>
              <p className="text-xs text-gray-500">Orders over PKR 5,000</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-brand-charcoal rounded-lg border border-brand-gray">
            <RefreshCw className="w-6 h-6 text-gold-500" />
            <div>
              <p className="text-sm font-medium">Easy Returns</p>
              <p className="text-xs text-gray-500">7-day return policy</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-brand-charcoal rounded-lg border border-brand-gray">
            <Award className="w-6 h-6 text-gold-500" />
            <div>
              <p className="text-sm font-medium">100% Authentic</p>
              <p className="text-xs text-gray-500">Genuine products</p>
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-4 mb-12">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-gold-500' : 'text-gray-500'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step >= 1 ? 'bg-gold-500 text-brand-black' : 'bg-brand-gray'
            }`}>
              {step > 1 ? <Check className="w-4 h-4" /> : '1'}
            </div>
            <span className="hidden sm:inline">Shipping</span>
          </div>
          <div className="flex-1 h-px bg-brand-gray" />
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-gold-500' : 'text-gray-500'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step >= 2 ? 'bg-gold-500 text-brand-black' : 'bg-brand-gray'
            }`}>
              2
            </div>
            <span className="hidden sm:inline">Payment</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div className="space-y-6">
                  <div className="bg-brand-charcoal border border-brand-gray rounded-xl p-6">
                    <h2 className="text-lg font-semibold mb-6">Shipping Information</h2>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Full Name *</label>
                        <input
                          type="text"
                          value={shippingInfo.full_name}
                          onChange={e => setShippingInfo({ ...shippingInfo, full_name: e.target.value })}
                          className={`input-field ${errors.full_name ? 'border-red-500' : ''}`}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email *</label>
                        <input
                          type="email"
                          value={shippingInfo.email}
                          onChange={e => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                          className={`input-field ${errors.email ? 'border-red-500' : ''}`}
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium mb-2">Phone *</label>
                      <input
                        type="tel"
                        value={shippingInfo.phone}
                        onChange={e => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                        className={`input-field ${errors.phone ? 'border-red-500' : ''}`}
                        placeholder="+92 300 123 4567"
                      />
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium mb-2">Address Line 1 *</label>
                      <input
                        type="text"
                        value={shippingInfo.address_line_1}
                        onChange={e => setShippingInfo({ ...shippingInfo, address_line_1: e.target.value })}
                        className={`input-field ${errors.address_line_1 ? 'border-red-500' : ''}`}
                        placeholder="Street address"
                      />
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium mb-2">Address Line 2</label>
                      <input
                        type="text"
                        value={shippingInfo.address_line_2}
                        onChange={e => setShippingInfo({ ...shippingInfo, address_line_2: e.target.value })}
                        className="input-field"
                        placeholder="Apartment, suite, etc. (optional)"
                      />
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mt-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">City *</label>
                        <input
                          type="text"
                          value={shippingInfo.city}
                          onChange={e => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                          className={`input-field ${errors.city ? 'border-red-500' : ''}`}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">State</label>
                        <input
                          type="text"
                          value={shippingInfo.state}
                          onChange={e => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Postal Code *</label>
                        <input
                          type="text"
                          value={shippingInfo.postal_code}
                          onChange={e => setShippingInfo({ ...shippingInfo, postal_code: e.target.value })}
                          className={`input-field ${errors.postal_code ? 'border-red-500' : ''}`}
                        />
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Continue to Payment
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div className="bg-brand-charcoal border border-brand-gray rounded-xl p-6">
                    <h2 className="text-lg font-semibold mb-6">Shipping Method</h2>
                    <div className="space-y-3">
                      <label className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-colors ${
                        shippingMethod === 'standard' ? 'border-gold-500 bg-gold-500/5' : 'border-brand-gray'
                      }`}>
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shipping"
                            checked={shippingMethod === 'standard'}
                            onChange={() => setShippingMethod('standard')}
                            className="w-4 h-4 text-gold-500"
                          />
                          <div>
                            <div className="font-medium">Standard Shipping</div>
                            <div className="text-gray-400 text-sm">2-4 business days</div>
                          </div>
                        </div>
                        <span className="text-gold-500 font-medium">
                          {subtotal >= 5000 ? 'FREE' : 'PKR 150'}
                        </span>
                      </label>

                      <label className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-colors ${
                        shippingMethod === 'express' ? 'border-gold-500 bg-gold-500/5' : 'border-brand-gray'
                      }`}>
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shipping"
                            checked={shippingMethod === 'express'}
                            onChange={() => setShippingMethod('express')}
                            className="w-4 h-4 text-gold-500"
                          />
                          <div>
                            <div className="font-medium">Express Shipping</div>
                            <div className="text-gray-400 text-sm">Next day delivery</div>
                          </div>
                        </div>
                        <span className="text-gold-500 font-medium">PKR 350</span>
                      </label>
                    </div>
                  </div>

                  <div className="bg-brand-charcoal border border-brand-gray rounded-xl p-6">
                    <h2 className="text-lg font-semibold mb-6">Payment Method</h2>
                    <div className="space-y-3">
                      {[
                        { id: 'cod', label: 'Cash on Delivery', fee: 50, icon: Truck },
                        { id: 'bank', label: 'Bank Transfer', fee: 0, icon: CreditCard },
                        { id: 'jazzcash', label: 'JazzCash', fee: 0, icon: CreditCard },
                        { id: 'easypaisa', label: 'EasyPaisa', fee: 0, icon: CreditCard },
                      ].map(method => (
                        <label
                          key={method.id}
                          className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-colors ${
                            paymentMethod === method.id ? 'border-gold-500 bg-gold-500/5' : 'border-brand-gray'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="payment"
                              checked={paymentMethod === method.id}
                              onChange={() => setPaymentMethod(method.id as typeof paymentMethod)}
                              className="w-4 h-4 text-gold-500"
                            />
                            <method.icon className="w-5 h-5 text-gold-500" />
                            <span className="font-medium">{method.label}</span>
                          </div>
                          {method.fee > 0 && (
                            <span className="text-gray-400 text-sm">+PKR {method.fee}</span>
                          )}
                        </label>
                      ))}
                    </div>
                  </div>

                  <button type="button" onClick={() => setStep(1)} className="btn-secondary w-full flex items-center justify-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Back to Shipping
                  </button>

                  <button type="submit" disabled={loading} className="btn-primary w-full">
                    {loading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : `Place Order - PKR ${total.toLocaleString()}`}
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-brand-charcoal border border-brand-gray rounded-xl p-6 sticky top-32">
              <h2 className="text-lg font-semibold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {items.map(item => (
                  <div key={`${item.product.id}-${item.size.size}`} className="flex gap-4">
                    <img
                      src={item.product.image_url}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">{item.product.name}</h4>
                      <p className="text-gray-400 text-xs">{item.size.size} x {item.quantity}</p>
                      <p className="text-gold-500 text-sm">PKR {(item.size.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-brand-gray pt-4 space-y-3">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>PKR {subtotal.toLocaleString()}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-green-500">
                    <span>Discount</span>
                    <span>-PKR {discount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span>{shippingCost === 0 ? 'FREE' : `PKR ${shippingCost}`}</span>
                </div>

                {codFee > 0 && (
                  <div className="flex justify-between text-gray-400">
                    <span>COD Fee</span>
                    <span>PKR {codFee}</span>
                  </div>
                )}

                <div className="flex justify-between text-lg font-semibold pt-3 border-t border-brand-gray">
                  <span>Total</span>
                  <span className="text-gold-500">PKR {total.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium mb-2">Coupon Code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={e => setCouponCode(e.target.value)}
                    className="input-field flex-1"
                    placeholder="Enter code"
                  />
                  <button
                    type="button"
                    onClick={applyCoupon}
                    className="btn-secondary"
                  >
                    Apply
                  </button>
                </div>
                {couponError && (
                  <div className="flex items-center gap-2 mt-2 text-red-500 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    {couponError}
                  </div>
                )}
                {discount > 0 && (
                  <div className="flex items-center gap-2 mt-2 text-green-500 text-sm">
                    <Check className="w-4 h-4" />
                    Coupon applied!
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center gap-2 text-gray-400 text-sm">
                <Shield className="w-4 h-4 text-gold-500" />
                Secure checkout. Your data is protected.
              </div>

              {/* Help Section */}
              <div className="mt-6 p-4 bg-brand-darker rounded-lg border border-brand-gray">
                <p className="text-sm text-gray-400 mb-2">Need help with your order?</p>
                <a
                  href="https://wa.me/923001234567?text=Hi!%20I%20need%20help%20with%20my%20order"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gold-500 hover:text-gold-400 text-sm font-medium"
                >
                  <Phone className="w-4 h-4" />
                  Contact us on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
