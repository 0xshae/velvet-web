import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Velvet Manifesto | Reclaiming the Inbox",
  description: "The cryptographic upgrade to the inbox. We are bringing the point-of-sale to the payload.",
};

export default function ManifestoPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#A1A1AA] selection:bg-blue-500/30 font-sans selection:text-white">
      <main className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-sm font-medium hover:text-white transition-colors mb-16 opacity-60 hover:opacity-100"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        
        <article className="prose prose-invert prose-lg md:prose-xl max-w-none">
          <h1 className="text-white font-extrabold tracking-tight mb-16 text-4xl md:text-5xl lg:text-6xl leading-[1.1]">
            The Velvet Manifesto: Reclaiming the Inbox
          </h1>
          
          <div className="space-y-12">
            <section>
              <h2 className="text-white font-bold tracking-tight text-2xl md:text-3xl mb-6">
                The Metadata Trap
              </h2>
              <p className="leading-relaxed">
                For thirty years, we were told encryption was enough. We believed that if the contents of our messages were locked, we were safe. We were wrong. As the former Director of the NSA infamously admitted: "We kill people based on metadata."
              </p>
              <p className="leading-relaxed mt-4">
                Adversaries—whether they are surveillance states or advertising algorithms—do not need to read your letters. They only need to read the envelope. By tracking who you talk to, when, and from where, centralized servers map your entire social graph. The current internet forces us to pay for connectivity with our privacy.
              </p>
            </section>

            <section>
              <h2 className="text-white font-bold tracking-tight text-2xl md:text-3xl mb-6">
                The Walled Gardens of Commerce
              </h2>
              <p className="leading-relaxed">
                The creator economy is equally broken. If you want to monetize your audience, you are forced into walled gardens.
              </p>
              <p className="leading-relaxed mt-4">
                Legacy rails like Stripe charge a 30-cent fixed fee, making sub-dollar micropayments mathematically impossible. Platforms like Substack demand a 10% cut and force your audience into rigid monthly subscriptions. When you post a link on social media, algorithms throttle your reach to keep users on their platform. You don't own your distribution, and you don't own your revenue.
              </p>
            </section>

            <section>
              <h2 className="text-white font-bold tracking-tight text-2xl md:text-3xl mb-6">
                The Last Open Protocol
              </h2>
              <p className="leading-relaxed">
                We do not need another siloed chat app, and we do not need another centralized subscription platform. We need to upgrade the only truly open, decentralized communication network the internet has left: Email (SMTP).
              </p>
              <p className="leading-relaxed mt-4">
                Email guarantees 100% reach to your true fans. It is the internet's ultimate system of record.
              </p>
            </section>

            <section>
              <h2 className="text-white font-bold tracking-tight text-2xl md:text-3xl mb-6">
                Enter Velvet
              </h2>
              <p className="leading-relaxed">
                Velvet is the cryptographic upgrade to the inbox. We use the x402 payment protocol and the Base network to turn standard email into a frictionless point-of-sale.
              </p>
              <p className="leading-relaxed mt-4">
                By leveraging Account Abstraction (Coinbase Smart Wallets), we make the crypto completely invisible. Your audience unlocks premium text, alpha, and files with FaceID and a single tap. Sub-cent gas fees make $0.50 impulse-buys highly profitable. You own your smart contract, you keep your revenue, and your audience never leaves their inbox.
              </p>
              <p className="leading-relaxed mt-8 font-medium text-white text-xl">
                We are bringing the point-of-sale to the payload.<br/>
                Welcome to the monetized internet.
              </p>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
