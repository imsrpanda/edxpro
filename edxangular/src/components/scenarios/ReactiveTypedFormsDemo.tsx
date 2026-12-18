import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileCheck, Plus, Trash2, CheckCircle2, AlertCircle, Plane } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface Passenger {
  id: string;
  name: string;
  passport: string;
  seatClass: 'ECONOMY' | 'BUSINESS';
}

export const ReactiveTypedFormsDemo: React.FC = () => {
  const [contactEmail, setContactEmail] = useState<string>('sarah.connor@sky.net');
  const [passengers, setPassengers] = useState<Passenger[]>([
    { id: 'p1', name: 'Sarah Connor', passport: 'USA-904128', seatClass: 'BUSINESS' },
    { id: 'p2', name: 'John Connor', passport: 'USA-771239', seatClass: 'ECONOMY' },
  ]);

  const [submittedPayload, setSubmittedPayload] = useState<any | null>(null);

  const addPassenger = () => {
    sounds.playClick();
    const newPassenger: Passenger = {
      id: `p${Date.now()}`,
      name: '',
      passport: '',
      seatClass: 'ECONOMY',
    };
    setPassengers(prev => [...prev, newPassenger]);
  };

  const removePassenger = (index: number) => {
    sounds.playClick();
    setPassengers(prev => prev.filter((_, i) => i !== index));
  };

  const updatePassenger = (index: number, field: keyof Passenger, value: string) => {
    setPassengers(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = contactEmail.includes('@') && passengers.every(p => p.name.trim() && p.passport.length >= 6);

    if (isValid) {
      sounds.playSuccess();
      setSubmittedPayload({
        contactEmail,
        totalPassengers: passengers.length,
        passengers,
        bookingTimestamp: new Date().toISOString(),
      });
    } else {
      sounds.playError();
      alert('Form is invalid! Please provide a valid email and passport (min 6 characters) for all passengers.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Plane className="w-5 h-5 text-emerald-500" /> Typed Reactive Forms & FormArray Laboratory
          </h3>
          <p className="text-xs text-slate-400">
            Dynamically add and validate passengers with Angular 14+ strictly-typed <code className="text-emerald-400">FormGroup</code> & <code className="text-emerald-400">FormArray</code>.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300">
          <FileCheck className="w-3.5 h-3.5" /> 100% Compile-Time Types
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side: Interactive Form */}
        <form onSubmit={handleSubmit} className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">
              FormGroup.controls.contactEmail:
            </label>
            <input
              type="email"
              value={contactEmail}
              onChange={e => setContactEmail(e.target.value)}
              placeholder="Primary Contact Email"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 font-mono focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-300 font-bold">
                FormArray: passengers ({passengers.length})
              </span>
              <button
                type="button"
                onClick={addPassenger}
                className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1 transition-all"
              >
                <Plus className="w-3.5 h-3.5" /> + Add Passenger
              </button>
            </div>

            <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
              <AnimatePresence>
                {passengers.map((passenger, idx) => (
                  <motion.div
                    key={passenger.id}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>Passenger #{idx + 1}</span>
                      {passengers.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removePassenger(idx)}
                          className="text-rose-400 hover:text-rose-300 flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={passenger.name}
                        onChange={e => updatePassenger(idx, 'name', e.target.value)}
                        placeholder="Full Legal Name"
                        className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 font-mono"
                      />
                      <input
                        type="text"
                        value={passenger.passport}
                        onChange={e => updatePassenger(idx, 'passport', e.target.value)}
                        placeholder="Passport (6+ chars)"
                        className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 font-mono"
                      />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-lg shadow-emerald-600/20"
          >
            Submit Typed Flight Booking
          </button>
        </form>

        {/* Right Side: Raw Value Telemetry */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Form.getRawValue() Reactive Telemetry
          </span>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-emerald-300 max-h-[300px]">
            <pre>
              <code>
                {JSON.stringify(
                  submittedPayload || {
                    contactEmail,
                    passengers,
                    valid: contactEmail.includes('@') && passengers.every(p => p.name && p.passport.length >= 6),
                    status: 'VALIDATING'
                  },
                  null,
                  2
                )}
              </code>
            </pre>
          </div>

          <div className="text-xs text-slate-400 p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
            <strong className="text-slate-200 block">Typed Forms Benefit:</strong>
            <p>
              In Angular 14+, accessing <code className="text-emerald-400">form.controls.contactEmail.value</code> has the exact TypeScript type <code className="text-cyan-400">string</code> rather than <code className="text-rose-400">any</code>. If you misspell a field, compilation fails instantly!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
