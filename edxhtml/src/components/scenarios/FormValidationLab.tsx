import React, { useState, useRef } from 'react';
import { soundEffects } from '../../utils/sound';

export const FormValidationLab: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [coupon, setCoupon] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [customErrorActive, setCustomErrorActive] = useState(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const couponRef = useRef<HTMLInputElement>(null);

  // Custom validity handler
  const handleCouponChange = (val: string) => {
    setCoupon(val);
    if (couponRef.current) {
      if (val && !val.startsWith('HTML2026-')) {
        couponRef.current.setCustomValidity('Voucher must start with prefix "HTML2026-"');
        setCustomErrorActive(true);
      } else {
        couponRef.current.setCustomValidity('');
        setCustomErrorActive(false);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEffects.success();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  // Inspect validity
  const getValidityDetails = (ref: React.RefObject<HTMLInputElement>) => {
    if (!ref.current) return null;
    const v = ref.current.validity;
    return {
      valid: v.valid,
      valueMissing: v.valueMissing,
      typeMismatch: v.typeMismatch,
      patternMismatch: v.patternMismatch,
      tooShort: v.tooShort,
      rangeUnderflow: v.rangeUnderflow,
      customError: v.customError,
      validationMessage: ref.current.validationMessage,
    };
  };

  const emailValidity = getValidityDetails(emailRef);
  const couponValidity = getValidityDetails(couponRef);

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-slate-900/80 border border-orange-500/30 rounded-xl p-5 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-3 mb-2">
          <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-md bg-orange-500/20 text-orange-400 border border-orange-500/30">
            HTML5 Living Standard
          </span>
          <span className="text-slate-400 text-xs font-mono">Constraint Validation API & ValidityState</span>
        </div>
        <h3 className="text-lg font-bold text-white mb-1">
          Native Client-Side Validation without 45KB JavaScript Libraries
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          The browser ships a blazing-fast native validation engine. Attributes like <code className="text-orange-300">required</code>, <code className="text-orange-300">pattern</code>, <code className="text-orange-300">minlength</code>, and the JavaScript <code className="text-orange-300">element.validity</code> object give instant accessibility-compliant feedback.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Form */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-xl p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
              Checkout Registration Form
            </h4>
            <span className="text-xs text-slate-400">Pure HTML5 Constraint Validated</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center justify-between">
                <span>Email Address <span className="text-rose-400">*</span></span>
                <span className="text-[10px] text-slate-500 font-mono">type="email" required</span>
              </label>
              <input
                ref={emailRef}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="architect@domain.com"
                className="w-full px-3.5 py-2.5 bg-slate-950/80 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors invalid:border-rose-500/70"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center justify-between">
                <span>Secure Password <span className="text-rose-400">*</span></span>
                <span className="text-[10px] text-slate-500 font-mono">minlength="8" required</span>
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters..."
                className="w-full px-3.5 py-2.5 bg-slate-950/80 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors invalid:border-rose-500/70"
              />
            </div>

            {/* Custom Discount Coupon */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center justify-between">
                <span>VIP Voucher Code (Custom API)</span>
                <span className="text-[10px] text-amber-400 font-mono">setCustomValidity()</span>
              </label>
              <input
                ref={couponRef}
                type="text"
                value={coupon}
                onChange={(e) => handleCouponChange(e.target.value)}
                placeholder="Prefix 'HTML2026-PRO'..."
                className={`w-full px-3.5 py-2.5 bg-slate-950/80 border rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none transition-colors ${
                  customErrorActive
                    ? 'border-rose-500 focus:border-rose-500 ring-1 ring-rose-500/30'
                    : 'border-slate-700 focus:border-orange-500'
                }`}
              />
              {customErrorActive && (
                <p className="mt-1 text-xs text-rose-400 font-medium flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  Custom error: Must start with "HTML2026-"
                </p>
              )}
            </div>

            {/* Age Range */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center justify-between">
                <span>Age of Account Holder</span>
                <span className="text-[10px] text-slate-500 font-mono">type="number" min="18" max="120"</span>
              </label>
              <input
                type="number"
                min={18}
                max={120}
                value={age}
                onChange={(e) => setAge(e.target.value ? Number(e.target.value) : '')}
                placeholder="18+"
                className="w-full px-3.5 py-2.5 bg-slate-950/80 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
              />
            </div>

            {/* Checkbox */}
            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(e) => {
                    soundEffects.tap();
                    setAgreed(e.target.checked);
                  }}
                  className="mt-1 w-4 h-4 rounded border-slate-700 text-orange-500 focus:ring-orange-500 bg-slate-900 cursor-pointer"
                />
                <span className="text-xs text-slate-300 group-hover:text-white transition-colors">
                  I accept the Web Platform Standards Agreement and Privacy Charter <span className="text-rose-400">*</span>
                </span>
              </label>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 px-4 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold rounded-lg shadow-lg shadow-orange-500/25 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <span>Trigger Native HTML5 Validation & Submit</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </form>

          {submitted && (
            <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-300 text-xs flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span><strong>Form Passed Constraint Checks!</strong> Synthetic DOM event dispatched with 0 validation errors.</span>
            </div>
          )}
        </div>

        {/* Live ValidityState Inspector */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-3 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Email ValidityState Live Flags
            </h4>

            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between p-2 rounded bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400">valid:</span>
                <span className={emailValidity?.valid ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                  {String(emailValidity?.valid ?? false)}
                </span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400">valueMissing:</span>
                <span className={emailValidity?.valueMissing ? 'text-amber-400' : 'text-slate-500'}>
                  {String(emailValidity?.valueMissing ?? false)}
                </span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400">typeMismatch:</span>
                <span className={emailValidity?.typeMismatch ? 'text-amber-400' : 'text-slate-500'}>
                  {String(emailValidity?.typeMismatch ?? false)}
                </span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400">validationMessage:</span>
                <span className="text-orange-300 truncate max-w-[180px]">
                  "{emailValidity?.validationMessage || 'None'}"
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Voucher CustomValidity State
            </h4>

            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex justify-between p-2 rounded bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400">customError:</span>
                <span className={couponValidity?.customError ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                  {String(couponValidity?.customError ?? false)}
                </span>
              </div>
              <div className="p-2 rounded bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400 block mb-1">activeCustomMessage:</span>
                <span className="text-rose-300 break-words text-[11px]">
                  {couponValidity?.validationMessage || '(clean string - no error)'}
                </span>
              </div>
            </div>
          </div>

          {/* Under the hood tip */}
          <div className="p-4 bg-orange-950/20 border border-orange-500/20 rounded-xl text-xs text-orange-200/90 space-y-1">
            <p className="font-semibold text-orange-300">💡 Senior Platform Architecture Note</p>
            <p className="leading-relaxed">
              Never use JavaScript <code className="text-white">e.preventDefault()</code> just to rewrite validation. Instead, use <code className="text-white">form.checkValidity()</code> and style fields with <code className="text-white">:user-invalid</code> (CSS Selectors 4), ensuring errors only show <em>after</em> the user has interacted.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
