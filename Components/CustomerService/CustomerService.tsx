"use client";

import { motion, AnimatePresence } from "framer-motion";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CustomerService({ open, onClose }: Props) {
  return (
    <AnimatePresence>

      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[1000] p-4"
        >

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative"
          >

            {/* Close Button */}

            <button
              onClick={onClose}
              className="absolute top-3 right-4 text-gray-400 hover:text-gray-700 text-xl"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold text-[#160053] mb-2">
              Need Help?
            </h2>

            <p className="text-gray-500 mb-6 text-sm">
              Choose how you'd like to reach ARCE support.
            </p>

            <div className="space-y-3">

              {/* WhatsApp */}

              <a
                href="https://wa.me/2348121269433"
                target="_blank"
                className="flex items-center gap-4 p-4 border rounded-xl hover:bg-green-50 transition"
              >
                <span className="text-2xl">💬</span>

                <div>
                  <p className="font-medium text-gray-800">
                    WhatsApp Chat
                  </p>
                  <p className="text-sm text-gray-500">
                    Instant help on WhatsApp
                  </p>
                </div>
              </a>

              {/* Email */}

              <a
                href="mailto:arcehousing@gmail.com"
                className="flex items-center gap-4 p-4 border rounded-xl hover:bg-blue-50 transition"
              >
                <span className="text-2xl">📧</span>

                <div>
                  <p className="font-medium text-gray-800">
                    Email Support
                  </p>
                  <p className="text-sm text-gray-500">
                    arcehousing@gmail.com
                  </p>
                </div>
              </a>

              {/* Call */}

              <a
                href="tel:+2348101234567"
                className="flex items-center gap-4 p-4 border rounded-xl hover:bg-purple-50 transition"
              >
                <span className="text-2xl">📞</span>

                <div>
                  <p className="font-medium text-gray-800">
                    Call Us
                  </p>
                  <p className="text-sm text-gray-500">
                    +234 810 123 4567
                  </p>
                </div>
              </a>

            </div>

          </motion.div>
        </motion.div>
      )}

    </AnimatePresence>
  );
}