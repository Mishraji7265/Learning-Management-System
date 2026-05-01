'use client';
import { useState } from 'react';
import { CreditCard, ShieldCheck, CheckCircle, Loader2, X } from 'lucide-react';

export default function CheckoutModal({ course, onClose }: { course: any, onClose: () => void }) {
  const [step, setStep] = useState<'details' | 'processing' | 'success'>('details');

  const handlePayment = () => {
    setStep('processing');
    setTimeout(() => setStep('success'), 2500);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel animate-fade-in p-8 text-center max-w-md">
        {step !== 'success' && (
          <button className="absolute top-4 right-4 text-secondary hover:text-white" onClick={onClose}>
            <X size={20} />
          </button>
        )}

        {step === 'details' && (
          <>
            <h2 className="mb-2">Checkout</h2>
            <p className="text-secondary mb-6">Upgrade to get lifetime access to <b>{course.title}</b></p>
            
            <div className="bg-surface/30 p-4 rounded-lg mb-6 text-left border border-white/5">
              <div className="flex-between font-bold mb-2">
                <span>Course Price</span>
                <span>$49.99</span>
              </div>
              <div className="flex-between text-xs text-secondary">
                <span>Tax (Incl.)</span>
                <span>$0.00</span>
              </div>
            </div>

            <div className="auth-form mb-6 text-left">
              <div className="form-group">
                <label><CreditCard size={16} /> Card Details</label>
                <div className="flex gap-2">
                  <input type="text" placeholder="Card Number" className="flex-1" value="4242 4242 4242 4242" readOnly />
                </div>
              </div>
              <div className="flex gap-4">
                <div className="form-group flex-1">
                  <input type="text" placeholder="MM/YY" value="12/26" readOnly />
                </div>
                <div className="form-group flex-1">
                  <input type="password" placeholder="CVC" value="***" readOnly />
                </div>
              </div>
            </div>

            <button className="btn btn-primary w-full py-4 flex-center justify-center gap-2" onClick={handlePayment}>
              Pay $49.99 Securely
            </button>
            <div className="flex-center justify-center gap-2 mt-4 text-xs text-secondary">
              <ShieldCheck size={14} /> Secured by Stripe Encryption
            </div>
          </>
        )}

        {step === 'processing' && (
          <div className="py-12">
            <Loader2 size={64} className="animate-spin text-primary mb-6 mx-auto" />
            <h3>Processing Payment...</h3>
            <p className="text-secondary mt-2">Connecting to secure gateway.</p>
          </div>
        )}

        {step === 'success' && (
          <div className="py-8 animate-fade-in">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-accent/20 rounded-full text-accent">
                <CheckCircle size={64} />
              </div>
            </div>
            <h2>Payment Successful!</h2>
            <p className="text-secondary mt-4">Welcome to the course, Alex. Your access has been unlocked.</p>
            <button className="btn btn-primary w-full mt-8" onClick={() => window.location.reload()}>
              Start Learning
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
