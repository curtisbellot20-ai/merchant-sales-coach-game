import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAgent } from '../hooks/useAgent';

const TENURE_OPTIONS = ['< 1 month', '1-6 months', '6-12 months', '1+ year'];
const CHALLENGE_OPTIONS = ['Prospecting', 'Cold approach', 'Objection handling', 'Statement reading', 'Closing', 'Building residuals'];
const PRODUCT_OPTIONS = ['True Zero', 'Wholesale Rates', 'Cash Discount'];

function Pill({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
        active ? 'bg-green text-bg border-green' : 'bg-surface2 border-border text-ink hover:border-muted'
      }`}
    >
      {children}
    </button>
  );
}

export default function Onboarding() {
  const { createAgent } = useAgent();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [tenure, setTenure] = useState('');
  const [challenges, setChallenges] = useState([]);
  const [products, setProducts] = useState([]);

  const toggle = (list, setList, value) => {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const canContinue = [name.trim().length > 0, tenure.length > 0, challenges.length > 0, products.length > 0][step];

  const finish = () => {
    createAgent({ name: name.trim(), tenure, challenges, products });
    navigate('/academy');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg card p-8"
      >
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">🎓</span>
          <h1 className="text-2xl font-bold">Jadapay Academy</h1>
        </div>
        <p className="text-muted mb-6 text-sm">Let's set up your agent profile before you hit the map.</p>

        <div className="flex gap-1.5 mb-8">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-green' : 'bg-surface2'}`} />
          ))}
        </div>

        {step === 0 && (
          <div>
            <label className="label-mono block mb-2">Your name</label>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Jordan Reyes"
              className="w-full bg-surface2 border border-border rounded-xl px-4 py-3 outline-none focus:border-green transition-colors"
            />
          </div>
        )}

        {step === 1 && (
          <div>
            <label className="label-mono block mb-2">How long have you been with Jadapay?</label>
            <div className="flex flex-wrap gap-2">
              {TENURE_OPTIONS.map((opt) => (
                <Pill key={opt} active={tenure === opt} onClick={() => setTenure(opt)}>
                  {opt}
                </Pill>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <label className="label-mono block mb-2">What is your biggest challenge? (pick any)</label>
            <div className="flex flex-wrap gap-2">
              {CHALLENGE_OPTIONS.map((opt) => (
                <Pill key={opt} active={challenges.includes(opt)} onClick={() => toggle(challenges, setChallenges, opt)}>
                  {opt}
                </Pill>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <label className="label-mono block mb-2">What Jadapay products do you sell? (pick any)</label>
            <div className="flex flex-wrap gap-2">
              {PRODUCT_OPTIONS.map((opt) => (
                <Pill key={opt} active={products.includes(opt)} onClick={() => toggle(products, setProducts, opt)}>
                  {opt}
                </Pill>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between mt-8">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => s - 1)}
            className="btn-secondary"
          >
            Back
          </button>
          {step < 3 ? (
            <button type="button" disabled={!canContinue} onClick={() => setStep((s) => s + 1)} className="btn-primary">
              Continue
            </button>
          ) : (
            <button type="button" disabled={!canContinue} onClick={finish} className="btn-primary">
              Enter the Academy
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
