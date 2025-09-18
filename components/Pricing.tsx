"use client";
import React, { useState, useEffect } from "react";
import { paystackService, PaymentData } from "@/lib/paystack";

const plans = [
  {
    name: "Starter",
    price: 49.99,
    description: [
      "Up to 20 valuations/month",
      "Basic property analysis",
      "Standard report templates",
      "Market data access",
      "Email support",
    ],
    button: "Start Valuing",
    popular: false,
  },
  {
    name: "Professional",
    price: 99.99,
    description: [
      "Everything in Starter, plus:",
      "Unlimited valuations",
      "Advanced AI valuation tools",
      "Custom branding",
      "Team collaboration",
      "Priority support",
    ],
    button: "14-Day Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: 0,
    description: [
      "Everything in Pro, plus:",
      "Custom AI models",
      "Dedicated success manager",
      "API integration",
      "Custom workflows",
      "24/7 premium support",
    ],
    button: "Talk to Sales",
    popular: false,
  },
];

export default function Pricing() {
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handlePayment = async (plan: typeof plans[0]) => {
    // Handle Enterprise plan (no payment)
    if (plan.price === 0) {
      alert("Please contact sales for Enterprise plans at sales@ratemaster.com");
      return;
    }

    if (!isClient) {
      alert("Please wait for the page to load completely");
      return;
    }

    setIsLoading(plan.name);

    try {
      const paymentData: PaymentData = {
        email: "testuser@email.com", // In a real app, get from user input or auth
        amount: plan.price,
        metadata: {
          plan_name: plan.name,
          user_id: "user_123", // In a real app, get from auth
          billing_cycle: billingCycle,
        }
      };

      const result = await paystackService.initializePayment(paymentData);
      
      if (result.status) {
        // Show success message
        alert(`Payment successful! Reference: ${result.data?.reference}`);
      }
    } catch (error: any) {
      console.error('Payment error:', error);
      alert(`Payment failed: ${error.message || 'Unknown error'}`);
    } finally {
      setIsLoading(null);
    }
  };

  const getDisplayPrice = (price: number) => {
    if (price === 0) return "Custom";
    const displayPrice = billingCycle === 'annual' ? price * 12 * 0.75 : price; // 25% discount for annual
    return `$${displayPrice.toFixed(2)}${billingCycle === 'annual' ? '/year' : '/month'}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Valuation Made Simple
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Choose the perfect plan for your land valuation needs
        </p>
        
        {/* Billing Toggle */}
        <div className="flex items-center justify-center space-x-4 mb-8">
          <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-green-800' : 'text-gray-500'}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
            className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                billingCycle === 'annual' ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span className={`text-sm font-medium ${billingCycle === 'annual' ? 'text-green-800' : 'text-gray-500'}`}>
            Annual (Save 25%)
          </span>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className={`relative bg-white rounded-2xl shadow-lg p-8 ${
              plan.popular 
                ? 'border-2 border-green-500 ring-2 ring-green-200' 
                : 'border border-gray-200'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-green-800 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Recommended
                </span>
              </div>
            )}
            
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <p className="text-gray-600 mb-6">
                {plan.name === 'Starter' && 'Perfect for individual valuers'}
                {plan.name === 'Professional' && 'For growing valuation firms'}
                {plan.name === 'Enterprise' && 'For large valuation organizations'}
              </p>
              
              <div className="mb-8">
                <span className="text-4xl font-bold text-green-800">
                  {getDisplayPrice(plan.price)}
                </span>
                {billingCycle === 'annual' && plan.price > 0 && (
                  <p className="text-sm text-green-600 mt-1">Save 25% annually</p>
                )}
              </div>

              <ul className="text-left space-y-3 mb-8">
                {plan.description.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handlePayment(plan)}
                disabled={isLoading === plan.name}
                className={`w-full py-3 px-6 rounded-xl font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-green-800 text-white hover:bg-green-900'
                    : 'bg-green-700 text-white hover:bg-green-800'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isLoading === plan.name ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Processing...
                  </div>
                ) : (
                  plan.button
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}