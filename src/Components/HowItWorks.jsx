import { FaRegClipboard, FaLock, FaCheckCircle } from "react-icons/fa";

const HowItWorks = () => {
  return (
    <section className="py-15 text-white">
        <div className="flex items-center gap-4 mb-10">
            <div className="w-1.5 h-14 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 rounded-sm"></div>
            <div>
                <h2 className="text-4xl md:text-5xl font-black text-primary leading-tight">
                    How It <span className="text-indigo-600">Works</span>
                </h2>
                <p className="text-gray-300 text-lg max-w-2xl mx-auto"> Get started in just a few simple steps. It's fast, secure, and easy.</p>
            </div>
        </div>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mx-auto">

        {/* Step 1 */}
        <div className="relative bg-black/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-xl hover:scale-105 transition-transform duration-300 group overflow-hidden">
          <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6 bg-gradient-to-br from-pink-500 to-red-400 shadow-lg transform group-hover:rotate-12 transition">
            <FaRegClipboard className="text-white text-3xl" />
          </div>
          <h3 className="text-xl font-semibold text-primary mb-2">
            Post or Find a Service
          </h3>
          <p className="text-secondary text-sm">
            Create your service post or browse thousands from others.
          </p>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500 opacity-20 blur-3xl animate-pulse" />
        </div>

        {/* Step 2 */}
        <div className="relative bg-black/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-xl hover:scale-105 transition-transform duration-300 group overflow-hidden">
          <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6 bg-gradient-to-br from-green-400 to-teal-400 shadow-lg transform group-hover:rotate-12 transition">
            <FaLock className="text-white text-3xl" />
          </div>
          <h3 className="text-xl font-semibold text-primary mb-2">
            Book Securely
          </h3>
          <p className="text-secondary text-sm">
            Use our secure system to book services with confidence.
          </p>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-tr from-green-400 via-blue-400 to-purple-500 opacity-20 blur-3xl animate-pulse" />
        </div>

        {/* Step 3 */}
        <div className="relative bg-black/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-xl hover:scale-105 transition-transform duration-300 group overflow-hidden">
          <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6 bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg transform group-hover:rotate-12 transition">
            <FaCheckCircle className="text-white text-3xl" />
          </div>
          <h3 className="text-xl font-semibold text-primary mb-2">
            Get the Job Done
          </h3>
          <p className="text-secondary text-sm">
            Connect, collaborate, and complete your task hassle-free.
          </p>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-tr from-blue-400 via-purple-400 to-pink-500 opacity-20 blur-3xl animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
