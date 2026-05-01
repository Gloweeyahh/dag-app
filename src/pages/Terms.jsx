import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from '../assets/favicon.png';
import { PrimaryButton, BackButton } from "../components/Button";

export default function Terms() {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 flex justify-center">
      <div className="max-w-md w-full space-y-5">

        <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4">
          <img src={logo} alt="DAG Logo" className="h-12 w-12 rounded-xl shadow-sm border border-primary" />
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Digital Ascension Group LLC</h2>
            <p className="text-sm text-gray-500">Client agreement review</p>
          </div>
        </div>

        {/* PROGRESS */}
        <div className="bg-white p-4 rounded-2xl shadow-sm grid grid-cols-2 gap-3 text-center text-xs">
          <div className="flex flex-col items-center text-green-600">
            <div className="bg-green-500 text-white w-8 h-8 flex items-center justify-center rounded-full">✓</div>
            Your Info
          </div>
          <div className="flex flex-col items-center text-green-600">
            <div className="bg-green-500 text-white w-8 h-8 flex items-center justify-center rounded-full">✓</div>
            Choose Path
          </div>
          <div className="flex flex-col items-center text-blue-600">
            <div className="bg-blue-500 text-white w-8 h-8 flex items-center justify-center rounded-full">3</div>
            Terms
          </div>
          <div className="flex flex-col items-center text-gray-400">
            <div className="bg-gray-200 w-8 h-8 flex items-center justify-center rounded-full">4</div>
            Payment
          </div>
        </div>

        {/* TERMS CONTENT */}
        <div className="bg-white p-5 rounded-xl space-y-4 text-sm text-gray-700">

          <h2 className="text-lg font-bold text-black">
            You're almost there — just review and accept to continue.
          </h2>

          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">

            <p><strong>Client Agreement and Acknowledgment</strong></p>

            <p><strong>1. PAYMENT REQUIREMENT</strong><br/>
            Payment in full is required before DAG will begin or complete any LLC formation services. No filing or related work will occur until payment is received and confirmed.</p>

            <p><strong>2. CLIENT RESPONSIBILITY</strong><br/>
            I must accurately complete all business entity forms after payment. I am solely responsible for the accuracy and completeness of information provided.</p>

            <p><strong>3. SCOPE OF SERVICES</strong><br/>
            DAG provides business formation, structuring, and consulting services. DAG is not a law or accounting firm and does not provide legal or tax advice unless otherwise agreed in writing.</p>

            <p><strong>4. AUTHORIZATION TO PROCEED</strong><br/>
            Upon payment, I authorize DAG to proceed with LLC formation and related filings. I understand that processing times and outcomes depend on state agencies.</p>

            <p><strong>5. NO GUARANTEE OF OUTCOME</strong><br/>
            DAG will exercise reasonable care and diligence but cannot guarantee approval, timing, or results.</p>

            <p><strong>6. CONFIDENTIALITY</strong><br/>
            DAG will maintain the confidentiality of my information except as required for filings or by law.</p>

            <p><strong>7. ENTIRE AGREEMENT</strong><br/>
            This acknowledgment, together with DAG's published service descriptions, constitutes the entire agreement regarding LLC formation services.</p>

            <p>
              I have read, understand, and agree to the Digital Ascension Group Client Agreement and Acknowledgment. I understand that payment is required before my LLC application will be processed, and that I am responsible for accurately completing the LLC business entity form after payment.
            </p>

          </div>

          {/* CHECKBOX */}
          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={agreed}
              onChange={() => setAgreed(!agreed)}
            />
            <p className="text-xs">
              I agree to the terms and conditions
            </p>
          </div>

        </div>

        {/* NAVIGATION */}
        <div className="flex gap-3">
          <BackButton onClick={() => navigate("/personal")}>
            Back
          </BackButton>

          <PrimaryButton
            onClick={() => navigate("/payment")}
            disabled={!agreed}
          >
            Next
          </PrimaryButton>
        </div>

      </div>
    </div>
  );
}
