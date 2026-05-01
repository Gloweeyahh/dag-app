import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";
import logo from '../assets/favicon.png';
import { PrimaryButton, BackButton } from "../components/Button";

export default function PersonalInfo() {
  const navigate = useNavigate();

  const savedUser = JSON.parse(localStorage.getItem("userData") || "{}") || {};
  const [form, setForm] = useState({
    firstName: savedUser.firstName || "",
    lastName: savedUser.lastName || "",
    email: savedUser.email || savedUser.userEmail || "",
    phone: savedUser.phone || "",
    businessName: savedUser.businessName || "",
    address: savedUser.address || "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const persistForm = (nextForm) => {
    const mergedData = {
      ...savedUser,
      ...nextForm,
    };
    localStorage.setItem("userData", JSON.stringify(mergedData));
  };

  const handleChange = (e) => {
    const nextForm = {
      ...form,
      [e.target.name]: e.target.value,
    };
    setForm(nextForm);
    persistForm(nextForm);
  };

  const handleNext = async () => {
    try {
      setLoading(true);
      setError("");

      await API.post("/save-user", form);
      persistForm(form);
      navigate("/terms");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save your information.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10 bg-background dark:bg-darkbg transition-colors">
      <div className="mb-10 flex flex-col items-center gap-4">
        <img src={logo} alt="DAG Logo" className="h-16 w-16 rounded-2xl shadow-lg border-4 border-primary bg-white dark:bg-darkcard" />
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white text-center">Personal Information</h1>
        <p className="max-w-2xl text-center text-base text-gray-600 dark:text-muted">Add your details so DAG can personalize your onboarding and save progress.</p>
      </div>

      <div className="max-w-md w-full space-y-5">
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <div className="card space-y-3">
          <input
            name="firstName"
            placeholder="First Name"
            className="input"
            value={form.firstName}
            onChange={handleChange}
          />
          <input
            name="lastName"
            placeholder="Last Name"
            className="input"
            value={form.lastName}
            onChange={handleChange}
          />
          <input
            name="email"
            placeholder="Email"
            className="input"
            value={form.email}
            onChange={handleChange}
          />
          <input
            name="phone"
            placeholder="Phone Number"
            className="input"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <div className="card space-y-3">
          <input
            name="businessName"
            placeholder="Business Name"
            className="input"
            value={form.businessName}
            onChange={handleChange}
          />
          <input
            name="address"
            placeholder="Address"
            className="input"
            value={form.address}
            onChange={handleChange}
          />
        </div>

        <div className="flex gap-3">
          <BackButton onClick={() => navigate("/info")}>Back</BackButton>
          <PrimaryButton onClick={handleNext} type="button">
            {loading ? "Saving..." : "Next"}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
