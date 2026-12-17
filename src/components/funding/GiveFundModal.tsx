"use client";

import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiLock } from "react-icons/fi";
import { api, errorMessage } from "@/lib/api";
import { formatMoney } from "@/lib/format";

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;
const PRESETS = [5, 10, 25, 50];

function PayForm({ amount, onPaid, onBack }: { amount: number; onPaid: () => void; onBack: () => void }) {
  const stripe = useStripe();
  const elements = useElements();
  const [paying, setPaying] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setPaying(true);
    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        redirect: "if_required",
        confirmParams: { return_url: `${window.location.origin}/funding` },
      });
      if (error) throw new Error(error.message);
      if (paymentIntent?.status !== "succeeded") throw new Error("Payment was not completed");
      await api.post("/fundings", { paymentIntentId: paymentIntent.id });
      toast.success(`Thank you for giving ${formatMoney(amount)}!`);
      onPaid();
    } catch (err) {
      toast.error(errorMessage(err, "Payment failed"));
    } finally {
      setPaying(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <PaymentElement options={{ layout: "tabs" }} />
      <p className="rounded-xl bg-base-200 px-4 py-3 text-xs text-muted">
        Test mode: use card <strong className="text-ink">4242 4242 4242 4242</strong>, any future date and any CVC.
      </p>
      <div className="flex gap-3">
        <button type="button" className="btn-ghost-brand btn flex-1" onClick={onBack} disabled={paying}>
          Back
        </button>
        <button className="btn-brand flex-1 gap-2" disabled={!stripe || paying}>
          {paying ? <span className="loading loading-spinner loading-sm" /> : <FiLock />} Pay {formatMoney(amount)}
        </button>
      </div>
    </form>
  );
}

export default function GiveFundModal({ open, onClose, onPaid }: { open: boolean; onClose: () => void; onPaid: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [amount, setAmount] = useState(10);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  async function startPayment(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    try {
      const { data } = await api.post<{ clientSecret: string }>("/payments/create-intent", { amount });
      setClientSecret(data.clientSecret);
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setCreating(false);
    }
  }

  return (
    <dialog ref={ref} className="modal modal-bottom sm:modal-middle"
      onClose={() => {
        setClientSecret(null);
        onClose();
      }}
    >
      <div className="modal-box max-w-lg rounded-box p-6 sm:p-8">
        <h3 className="text-xl font-semibold text-ink">Give to the community fund</h3>
        <p className="mt-1 text-sm text-muted">Funds pay for blood bags, screening tests and transport for patients who cannot afford them.</p>

        {!stripePromise ? (
          <p className="mt-6 rounded-xl bg-rose-50 p-4 text-sm text-rose-800">Payments are not configured. Add the Stripe publishable key.</p>
        ) : clientSecret ? (
          <div className="mt-6">
            <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: "stripe", variables: { colorPrimary: "#b3123a", borderRadius: "12px", fontFamily: "Instrument Sans, system-ui, sans-serif" } } }}>
              <PayForm amount={amount} onBack={() => setClientSecret(null)} onPaid={onPaid} />
            </Elements>
          </div>
        ) : (
          <form onSubmit={startPayment} className="mt-6 space-y-5">
            <div className="grid grid-cols-4 gap-2">
              {PRESETS.map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setAmount(p)}
                  className={`btn rounded-xl ${amount === p ? "btn-primary" : "border-base-300 bg-base-100 shadow-none"}`}
                >
                  ${p}
                </button>
              ))}
            </div>
            <label className="block">
              <span className="field-label">Amount (USD)</span>
              <input
                type="number"
                min={1}
                max={10000}
                step="1"
                required
                className="field-input"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
              />
            </label>
            <div className="flex gap-3">
              <button type="button" className="btn-ghost-brand btn flex-1" onClick={onClose}>
                Cancel
              </button>
              <button className="btn-brand flex-1" disabled={creating || amount < 1}>
                {creating && <span className="loading loading-spinner loading-sm" />} Continue
              </button>
            </div>
          </form>
        )}
      </div>
      <form method="dialog" className="modal-backdrop">
        <button aria-label="Close">close</button>
      </form>
    </dialog>
  );
}
