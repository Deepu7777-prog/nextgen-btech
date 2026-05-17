import React from 'react';
import { ShieldCheck, Zap, Copy, CheckCircle, Instagram, Phone } from 'lucide-react';
import { APP_CONFIG } from '../config';

const PaymentSection = ({ itemName = "All Semesters Notes Bundle", price = "499" }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(APP_CONFIG.upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenInstagram = () => {
    window.open(APP_CONFIG.instagramUrl, '_blank');
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-premium p-6 sm:p-8 max-w-3xl mx-auto my-12 overflow-hidden relative">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-primary-100 rounded-full filter blur-3xl opacity-40 -mr-16 -mt-16"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-100 rounded-full filter blur-3xl opacity-40 -ml-16 -mb-16"></div>

      <div className="relative z-10">
        <div className="text-center max-w-lg mx-auto mb-8">
          <span className="bg-primary-50 text-primary-600 font-extrabold text-xs tracking-wider uppercase px-3.5 py-1.5 rounded-full inline-block mb-3 border border-primary-100">
            Instant Study Access
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
            Pay & Get Access Instantly
          </h2>
          <p className="text-slate-500 text-sm sm:text-base">
            Get lifetime direct download files & personalized Instagram support inside 5 minutes!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left: QR Code and details */}
          <div className="flex flex-col items-center p-4 bg-slate-50 rounded-2xl border border-slate-200/60 shadow-sm">
            <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 max-w-[240px] w-full aspect-square flex items-center justify-center mb-4">
              <img
                src={APP_CONFIG.qrImage}
                alt="PhonePe UPI QR Code"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            
            <div className="text-center w-full space-y-3">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Scan using PhonePe, GPay, Paytm
              </p>
              
              {/* UPI ID Container */}
              <div className="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm">
                <span className="font-mono font-semibold text-slate-700 select-all">
                  {APP_CONFIG.upiId}
                </span>
                <button
                  onClick={handleCopyUpi}
                  className="text-primary-600 hover:text-primary-700 p-1 rounded-lg hover:bg-slate-100 transition-colors"
                  title="Copy UPI ID"
                >
                  {copied ? <CheckCircle className="h-4.5 w-4.5 text-accent-500" /> : <Copy className="h-4.5 w-4.5" />}
                </button>
              </div>

              {/* Phone Pay details */}
              <div className="flex items-center justify-center gap-1.5 text-slate-500 text-xs font-semibold">
                <Phone className="h-3.5 w-3.5" />
                <span>UPI Number: </span>
                <span className="text-slate-800 font-bold">{APP_CONFIG.paymentPhoneNumber}</span>
              </div>
            </div>
          </div>

          {/* Right: How it Works & Trust */}
          <div className="space-y-6">
            <h3 className="font-bold text-slate-900 text-base">Simple 5-Step Process</h3>
            
            <div className="space-y-4">
              {[
                { step: 1, text: "Click Instagram or scan the QR code to confirm notes/project." },
                { step: 2, text: `Enter the price amount (₹${price} for ${itemName}) or custom price.` },
                { step: 3, text: "Pay securely via your favorite UPI app." },
                { step: 4, text: "Send a screenshot of the payment receipt on Instagram." },
                { step: 5, text: "Get direct unlock links & study materials instantly!" }
              ].map((item) => (
                <div key={item.step} className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                    {item.step}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Trust Badges */}
            <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2.5">
                <div className="bg-accent-50 text-accent-600 p-2 rounded-xl">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Safe UPI Payment</h4>
                  <p className="text-[10px] text-slate-500">100% Encrypted</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="bg-primary-50 text-primary-600 p-2 rounded-xl">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Instant Delivery</h4>
                  <p className="text-[10px] text-slate-500">Sent on Insta</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleOpenInstagram}
              className="w-full btn-whatsapp py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all !bg-gradient-to-tr !from-pink-500 !to-orange-500 hover:scale-105"
            >
              <Instagram className="h-5 w-5" />
              <span>Paid? Claim Access on Instagram</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSection;
