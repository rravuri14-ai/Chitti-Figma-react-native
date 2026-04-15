import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { ArrowLeft, CreditCard, Smartphone, Building2, CheckCircle2, Lock, Crown, Star } from "lucide-react";
import { motion } from "motion/react";

export function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const { type, formData } = location.state || { type: "registration" };

  const [selectedPlan, setSelectedPlan] = useState<"basic" | "premium">("basic");
  const [paymentFrequency, setPaymentFrequency] = useState<"onetime" | "monthly">("onetime");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [paymentDetails, setPaymentDetails] = useState({
    upiId: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
    cardName: "",
  });

  const plans = {
    basic: {
      name: "Basic Plan",
      annual: 365,
      monthly: 30.42,
      features: ["Profile listing", "Contact details visible", "Basic support", "365 days access"],
    },
    premium: {
      name: "Premium Plan",
      annual: 999,
      monthly: 83.25,
      features: ["Premium badge", "Top listing priority", "Featured in search", "24/7 priority support", "Analytics dashboard"],
    },
  };

  const currentPlan = plans[selectedPlan];
  const displayAmount = paymentFrequency === "onetime" ? currentPlan.annual : currentPlan.monthly;

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, integrate with payment gateway
    const planName = currentPlan.name;
    const paymentType = paymentFrequency === "onetime" ? "one-time" : "monthly auto-pay";
    const message = paymentFrequency === "onetime"
      ? `Payment of ₹${displayAmount} successful! ${planName} activated.`
      : `First payment of ₹${displayAmount.toFixed(2)} successful! You will be charged monthly for 12 months. ${planName} activated.`;

    alert(`${message}\n\nYour application has been sent to franchise/HQ for approval.`);
    navigate("/categories");
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      <div className="bg-gradient-to-br from-[#0267ff] to-[#002d79] px-4 py-5 rounded-b-2xl">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <h1 className="text-xl text-white font-bold">Secure Payment</h1>
            <p className="text-white/80 text-xs">Complete your registration</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-5 space-y-4">
        {/* Plan Selection */}
        <div>
          <h2 className="text-[#002d79] font-bold mb-3">Choose Your Plan</h2>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {/* Basic Plan */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedPlan("basic")}
              className={`rounded-xl p-4 border-2 transition-all ${
                selectedPlan === "basic"
                  ? "border-[#0267ff] bg-[#0267ff]/5"
                  : "border-gray-200 bg-white"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-[#0267ff]/10 rounded-lg flex items-center justify-center">
                  <Star className="w-5 h-5 text-[#0267ff]" />
                </div>
                {selectedPlan === "basic" && (
                  <CheckCircle2 className="w-5 h-5 text-[#0267ff] ml-auto" />
                )}
              </div>
              <h3 className="text-[#002d79] font-bold text-sm mb-1">Basic</h3>
              <div className="text-left">
                <p className="text-2xl font-bold text-[#0267ff]">₹365</p>
                <p className="text-xs text-gray-500">₹1/day for 365 days</p>
              </div>
            </motion.button>

            {/* Premium Plan */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedPlan("premium")}
              className={`rounded-xl p-4 border-2 transition-all relative overflow-hidden ${
                selectedPlan === "premium"
                  ? "border-yellow-400 bg-gradient-to-br from-yellow-50 to-orange-50"
                  : "border-gray-200 bg-white"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
                  <Crown className="w-5 h-5 text-white" />
                </div>
                {selectedPlan === "premium" && (
                  <CheckCircle2 className="w-5 h-5 text-yellow-600 ml-auto" />
                )}
              </div>
              <h3 className="text-[#002d79] font-bold text-sm mb-1">Premium</h3>
              <div className="text-left">
                <p className="text-2xl font-bold text-yellow-600">₹999</p>
                <p className="text-xs text-gray-500">Full year access</p>
              </div>
            </motion.button>
          </div>

          {/* Plan Features */}
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
            <h4 className="text-[#002d79] font-semibold text-sm mb-2">Included in {currentPlan.name}</h4>
            <div className="space-y-1.5">
              {currentPlan.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-xs text-gray-600">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Payment Frequency Toggle */}
        <div>
          <h2 className="text-[#002d79] font-bold mb-3">Payment Option</h2>
          <div className="bg-gray-100 rounded-xl p-1 grid grid-cols-2 gap-1">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => setPaymentFrequency("onetime")}
              className={`py-3 rounded-lg font-semibold text-sm transition-all ${
                paymentFrequency === "onetime"
                  ? "bg-white text-[#0267ff] shadow-sm"
                  : "bg-transparent text-gray-600"
              }`}
            >
              One-time Payment
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => setPaymentFrequency("monthly")}
              className={`py-3 rounded-lg font-semibold text-sm transition-all ${
                paymentFrequency === "monthly"
                  ? "bg-white text-[#0267ff] shadow-sm"
                  : "bg-transparent text-gray-600"
              }`}
            >
              Monthly Auto-pay
            </motion.button>
          </div>
          {paymentFrequency === "monthly" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-3 bg-blue-50 rounded-lg p-3 border border-blue-100"
            >
              <p className="text-xs text-blue-900">
                <strong>₹{currentPlan.monthly.toFixed(2)}/month</strong> will be automatically charged for 12 months
                (Total: ₹{currentPlan.annual})
              </p>
            </motion.div>
          )}
        </div>

        {/* Amount Summary */}
        <div className="bg-gradient-to-r from-[#0267ff]/10 to-[#002d79]/10 rounded-xl p-5 border border-[#0267ff]/20">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-gray-600 block text-sm">
                {paymentFrequency === "onetime" ? "Total Amount" : "First Payment"}
              </span>
              {paymentFrequency === "monthly" && (
                <span className="text-xs text-gray-500">12 monthly payments</span>
              )}
            </div>
            <span className="text-2xl font-bold text-[#0267ff]">₹{displayAmount.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Lock className="w-3.5 h-3.5" />
            <span>Secure payment gateway</span>
          </div>
        </div>

        {/* Payment Method Selection */}
        <div>
          <h2 className="text-[#002d79] font-bold mb-3">Select Payment Method</h2>
          <div className="grid grid-cols-3 gap-2">
            {[
              { value: "upi", label: "UPI", icon: Smartphone },
              { value: "card", label: "Card", icon: CreditCard },
              { value: "netbanking", label: "Net Banking", icon: Building2 },
            ].map((method) => (
              <button
                key={method.value}
                type="button"
                onClick={() => setPaymentMethod(method.value)}
                className={`py-3 px-3 rounded-lg transition-all ${
                  paymentMethod === method.value
                    ? "bg-[#0267ff] text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <method.icon className={`w-5 h-5 mx-auto mb-1 ${paymentMethod === method.value ? "text-white" : "text-gray-500"}`} />
                <span className="text-xs font-medium">{method.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Payment Form */}
        <form onSubmit={handlePayment} className="space-y-4">
          {paymentMethod === "upi" && (
            <div>
              <label className="text-sm text-gray-600 mb-2 block">UPI ID *</label>
              <input
                type="text"
                required
                value={paymentDetails.upiId}
                onChange={(e) => setPaymentDetails({ ...paymentDetails, upiId: e.target.value })}
                className="w-full px-3 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                placeholder="yourname@upi"
              />
              <div className="mt-3 space-y-2">
                <p className="text-xs text-gray-500">Popular UPI apps:</p>
                <div className="flex gap-2">
                  {["Google Pay", "PhonePe", "Paytm"].map((app) => (
                    <div key={app} className="px-3 py-1.5 bg-gray-100 rounded-md text-xs text-gray-600">
                      {app}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {paymentMethod === "card" && (
            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Card Number *</label>
                <input
                  type="text"
                  required
                  maxLength={16}
                  value={paymentDetails.cardNumber}
                  onChange={(e) => setPaymentDetails({ ...paymentDetails, cardNumber: e.target.value })}
                  className="w-full px-3 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                  placeholder="1234 5678 9012 3456"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Cardholder Name *</label>
                <input
                  type="text"
                  required
                  value={paymentDetails.cardName}
                  onChange={(e) => setPaymentDetails({ ...paymentDetails, cardName: e.target.value })}
                  className="w-full px-3 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                  placeholder="Name on card"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">Expiry *</label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    maxLength={5}
                    value={paymentDetails.cardExpiry}
                    onChange={(e) => setPaymentDetails({ ...paymentDetails, cardExpiry: e.target.value })}
                    className="w-full px-3 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">CVV *</label>
                  <input
                    type="password"
                    required
                    maxLength={3}
                    value={paymentDetails.cardCvv}
                    onChange={(e) => setPaymentDetails({ ...paymentDetails, cardCvv: e.target.value })}
                    className="w-full px-3 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
                    placeholder="123"
                  />
                </div>
              </div>
            </div>
          )}

          {paymentMethod === "netbanking" && (
            <div>
              <label className="text-sm text-gray-600 mb-2 block">Select Your Bank *</label>
              <select
                required
                className="w-full px-3 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#0267ff]"
              >
                <option value="">Choose bank</option>
                <option value="sbi">State Bank of India</option>
                <option value="hdfc">HDFC Bank</option>
                <option value="icici">ICICI Bank</option>
                <option value="axis">Axis Bank</option>
                <option value="pnb">Punjab National Bank</option>
                <option value="other">Other Banks</option>
              </select>
            </div>
          )}

          {/* Security Info */}
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Lock className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-bold text-[#002d79] mb-1">Secure Payment</h3>
                <p className="text-xs text-gray-600">
                  Your payment information is encrypted and secure. We never store your card details.
                </p>
              </div>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-gradient-to-r from-[#0267ff] to-[#002d79] text-white py-4 rounded-xl font-bold shadow-sm flex items-center justify-center gap-2"
          >
            <Lock className="w-5 h-5" />
            Pay ₹{displayAmount.toFixed(2)}
            {paymentFrequency === "monthly" && <span className="text-sm font-normal opacity-90">/month</span>}
          </motion.button>

          <p className="text-xs text-gray-500 text-center">
            By proceeding, you agree to our terms and conditions
          </p>
        </form>

        {/* What Happens Next */}
        <div className="bg-gradient-to-r from-[#0267ff]/10 to-[#002d79]/10 rounded-xl p-4 border border-[#0267ff]/20">
          <h3 className="text-[#002d79] font-bold text-sm mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            What Happens Next?
          </h3>
          <div className="space-y-2 text-xs text-gray-600">
            <div className="flex items-start gap-2">
              <span className="text-[#0267ff] font-bold">1.</span>
              <span>Payment confirmation sent to your registered number</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#0267ff] font-bold">2.</span>
              <span>Application forwarded to franchise for review</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#0267ff] font-bold">3.</span>
              <span>HQ verifies and gives final approval</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-[#0267ff] font-bold">4.</span>
              <span>Your listing goes live on Chitti app!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
