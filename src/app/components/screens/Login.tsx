import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Phone, ArrowRight } from "lucide-react";
import logoImage from "figma:asset/8743f5b5064230abe49ac98bc30f5433dcb6c165.png";

export function Login() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");

  const handleContinue = () => {
    if (phone.length === 10) {
      navigate("/otp");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col items-center justify-center px-6 pb-20"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <img
            src={logoImage}
            alt="Chitti Logo"
            className="w-32 h-32 object-contain"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-3 text-[#002d79]">Welcome!</h1>
          <p className="text-gray-600 text-lg">
            Enter your mobile number to get started
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="w-full max-w-md"
        >
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#0267ff] flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <label className="text-sm text-gray-500 mb-1 block">
                  Mobile Number
                </label>
                <div className="flex gap-2">
                  <span className="text-2xl font-semibold text-[#002d79]">+91</span>
                  <input
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="9876543210"
                    className="flex-1 text-2xl font-semibold bg-transparent border-none outline-none text-[#002d79] placeholder:text-gray-300"
                  />
                </div>
              </div>
            </div>

            <div className="h-1 bg-gray-100 rounded-full mb-6 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(phone.length / 10) * 100}%` }}
                className="h-full bg-[#0267ff]"
              />
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleContinue}
              disabled={phone.length !== 10}
              className="w-full h-14 rounded-xl bg-[#0267ff] text-white font-semibold shadow-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              Continue
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>

          <p className="text-center text-sm text-gray-400 mt-6">
            By continuing, you agree to our Terms & Privacy Policy
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
