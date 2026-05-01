import { useEffect, useState } from "react";
import useUser from "../hooks/useUser";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";
import logo from '../assets/favicon.png';
import { PrimaryButton, BackButton } from "../components/Button";

export default function Payment() {
  const navigate = useNavigate();

  const [wallet, setWallet] = useState(null);
  const [selected, setSelected] = useState("pro");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);
  const { user, loading: userLoadingCheck } = useUser();
  const [buttonLoading, setButtonLoading] = useState(false);

// Get bundle name based on selection
  const getBundleName = () => {
    return selected === "basic" 
      ? "Complete Digital Asset LLC" 
      : "Complete Digital Asset LLC (Renewal Included)";
  };

  // STEP 1: CREATE PAYMENT
  const createPayment = async () => {
    if (!user?.id) {
      setError('User ID not found. Please complete registration.');
      return;
    }

    try {
      setButtonLoading(true);
      setError(null);

      // Pass the selected bundle as a query parameter
      const bundleName = getBundleName();
      const res = await API.get(`/create-payment/${user.id}?bundle=${encodeURIComponent(bundleName)}`);

      setWallet(res.data);
      setStatus("waiting");
      localStorage.setItem("paymentStatus", "pending");
      localStorage.setItem("selectedBundle", bundleName);
    } catch (err) {
      setError(err.response?.data?.message || 'Payment creation failed');
      console.error(err);
    } finally {
      setButtonLoading(false);
    }
  };

  // STEP 2: POLL PAYMENT STATUS
  useEffect(() => {
    if (!wallet || !user?.id) return;

    let cancelled = false;
    let polls = 0;
    const maxPolls = 360; // 30min

    const interval = setInterval(async () => {
      if (cancelled) return;
      polls++;
      if (polls > maxPolls) {
        setStatus("expired");
        clearInterval(interval);
        return;
      }

      try {
        const res = await API.get(`/payment-status/${user.id}`);

        if (res.data.status === "confirmed") {
          setStatus("confirmed");
          localStorage.setItem("paymentStatus", "paid");

          setTimeout(() => {
            navigate("/success");
          }, 2000);
          clearInterval(interval);
        }
      } catch (err) {
        console.error(err);
      }
    }, 5000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [wallet, user?.id, navigate]);

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 flex justify-center">
      <div className="max-w-md w-full space-y-5">

        <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4">
          <img src={logo} alt="DAG Logo" className="h-12 w-12 rounded-xl shadow-sm border border-primary" />
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Digital Ascension Group LLC</h2>
            <p className="text-sm text-gray-500">Payment summary</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-bold text-lg">Order Summary</h2>
              <p className="text-sm text-gray-600">Complete setup for your LLC and trading integration.</p>
            </div>
            <span className="text-xs uppercase tracking-[0.16em] text-primary font-semibold">{user?.email || "Guest"}</span>
          </div>

          <div className="border rounded-xl overflow-hidden">
            <div className="p-4 border-b bg-gray-50">
              <div className="font-semibold text-gray-900">Complete Digital Asset LLC (Renewal Included)</div>
              <p className="text-sm text-gray-600">This package includes full LLC formation, renewal, and business onboarding.</p>
            </div>

            <div className="p-4 grid grid-cols-2 gap-3 text-sm text-gray-700">
              <div>DFO LLC Package</div>
              <div className="text-right">$1,500.00</div>
              <div>Prepaid Renewal + Trading</div>
              <div className="text-right">$700.00</div>
            </div>

            <div className="p-4 border-t font-bold flex justify-between text-gray-900 bg-gray-50">
              <span>Total</span>
              <span>$2,200.00</span>
            </div>
          </div>
        </div>

        {/* BUNDLE SELECT */}
        <div className="bg-white p-5 rounded-xl space-y-3">

          <h2 className="font-bold">Select a bundle</h2>

          {/* CARD 1 */}
          <div
            onClick={() => setSelected("basic")}
            className={`border p-4 rounded-xl cursor-pointer ${
              selected === "basic"
                ? "border-blue-500 bg-blue-50"
                : ""
            }`}
          >
            <h3 className="font-semibold">
              Complete Digital Asset LLC
            </h3>

            <p className="text-sm text-gray-600">
              DFO LLC Package + Monthly Maintenance
            </p>

            <p className="font-bold mt-2">$1,600.00</p>
          </div>

          {/* CARD 2 */}
          <div
            onClick={() => setSelected("pro")}
            className={`border p-4 rounded-xl cursor-pointer ${
              selected === "pro"
                ? "border-blue-500 bg-blue-50"
                : ""
            }`}
          >
            <h3 className="font-semibold">
              Complete Digital Asset LLC (Renewal Included)
            </h3>

            <p className="text-sm text-gray-600">
              Full setup + renewal + trading integration
            </p>

            <p className="font-bold mt-2">$2,200.00</p>
          </div>

        </div>

        {/* PAYMENT SECTION */}
        <div className="bg-white p-5 rounded-xl space-y-3">

{(userLoadingCheck || !user) ? (
            <div className="p-5 text-center text-gray-500">Loading user...</div>
          ) : !wallet && !error ? (
            <PrimaryButton onClick={createPayment} disabled={buttonLoading}>
              {buttonLoading ? "Generating..." : "Proceed to Payment"}
            </PrimaryButton>
          ) : error && !wallet ? (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              {error}
              <PrimaryButton onClick={() => setError(null)} className="mt-2 w-full">
                Retry
              </PrimaryButton>
            </div>
          ) : null}

          {/* WALLET DISPLAY */}
          {wallet && (
            <div className="space-y-3 text-sm">

              <p className="font-semibold text-gray-700">
                Send XRP to:
              </p>

              <p className="break-all bg-gray-100 p-2 rounded">
                {wallet.address}
              </p>

              <p>
                Amount: <strong>{wallet.amount} XRP</strong>
              </p>

              <p>
                Destination Tag: <strong>{wallet.tag}</strong>
              </p>

              <p className="text-red-500 text-xs">
                IMPORTANT: Include destination tag or payment will fail
              </p>

              {/* STATUS */}
              <div className="pt-3 border-t">
                {status === "waiting" && (
                  <p className="text-yellow-600">
                    Waiting for payment...
                  </p>
                )}

                {status === "confirmed" && (
                  <p className="text-green-600">
                    Payment Confirmed ✔ Redirecting...
                  </p>
                )}
              </div>

            </div>
          )}
        </div>

        {/* NAVIGATION */}
        <div className="flex gap-3">
          <BackButton onClick={() => navigate("/terms")}>
            Back
          </BackButton>
        </div>

      </div>
    </div>
  );
}
