"use client";

import { motion } from "framer-motion";
import { Fingerprint, Zap, Mail, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-blue-500/30 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#050505]/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-bold text-xl tracking-tight">Velvet</span>
            <div className="w-2 h-2 rounded-full bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.8)] group-hover:shadow-[0_0_15px_rgba(37,99,235,1)] transition-shadow" />
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/manifesto"
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              Manifesto
            </Link>
            <Link
              href="https://velvet-seven-delta.vercel.app/"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10"
            >
              Open App
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="flex flex-col items-center text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl flex flex-col items-center gap-8"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.1]">
              The internet&apos;s first{" "}
              <span className="bg-gradient-to-r from-blue-500 to-indigo-500 text-transparent bg-clip-text">
                monetized inbox.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed">
              Distribute gated content directly to your fans. They unlock it instantly with FaceID and Coinbase Smart Wallets. Zero seed phrases. Sub-cent fees on Base.
            </p>

            <Link
              href="https://velvet-seven-delta.vercel.app/"
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(37,99,235,0.3)] hover:shadow-[0_0_40px_rgba(37,99,235,0.5)]"
            >
              <span className="relative z-10">Experience the Demo</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </section>

        {/* Social Proof */}
        <section className="py-12 border-t border-white/5 my-12">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex flex-col items-center gap-4 opacity-60 hover:opacity-100 transition-opacity duration-500"
          >
            <p className="text-sm font-medium tracking-widest uppercase text-gray-400">
              Powered by Base • Coinbase Smart Wallet • x402 Protocol
            </p>
          </motion.div>
        </section>

        {/* Features Bento Box */}
        <section className="py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col gap-4 p-8 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-sm hover:bg-white/[0.04] transition-colors group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-blue-500/20 transition-colors" />
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 mb-2 group-hover:scale-110 transition-transform duration-300">
                <Fingerprint className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold tracking-tight">Abstract the Wallet.</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Account abstraction means your Web2 audience pays with Apple Pay or FaceID. The crypto is invisible.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col gap-4 p-8 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-sm hover:bg-white/[0.04] transition-colors group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-indigo-500/20 transition-colors" />
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 mb-2 group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold tracking-tight">Kill the 30-Cent Fee.</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Stripe makes $0.50 micropayments impossible. Base makes them highly profitable. Keep 97.5% of your revenue.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col gap-4 p-8 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-sm hover:bg-white/[0.04] transition-colors group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-purple-500/20 transition-colors" />
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 mb-2 group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold tracking-tight">Own Your Distribution.</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Algorithms hide your links. Email guarantees 100% reach. Bring the point-of-sale directly into the content.
              </p>
            </motion.div>

          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 mt-12 bg-black/20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center justify-center gap-6">
          <Link
            href="/manifesto"
            className="text-sm font-medium text-gray-400 hover:text-white transition-colors hover:underline underline-offset-4"
          >
            Read the Manifesto
          </Link>
          <p className="text-gray-600 text-sm tracking-wide font-medium">
            Built for Base Batches 003.
          </p>
        </div>
      </footer>
    </div>
  );
}
