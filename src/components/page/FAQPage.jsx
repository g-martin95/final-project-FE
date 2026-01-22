import { useState } from "react";

function FaqItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="bg-[#2a2f38]/80 border border-white/10 rounded-2xl">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-4 py-4 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-[#ffb25a] font-semibold">{q}</span>
        <span className="text-[#ffb25a]/80 text-xl leading-none">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      {isOpen && (
        <div className="px-4 pb-4 text-[#ffb25a]/80 leading-relaxed">{a}</div>
      )}
    </div>
  );
}

function FAQ() {
  const sections = [
    {
      id: "general",
      label: "General",
      items: [
        {
          q: "What do you sell?",
          a: "We sell Magic singles and related products. Each listing shows condition, set, rarity and current stock.",
        },
        {
          q: "Are card images accurate?",
          a: "Images are used for identification. Condition and edition are always confirmed by the listing details (set/condition). If something looks off, contact support before purchasing.",
        },
        {
          q: "How do I know if a card is in stock?",
          a: "Stock is shown on each product card. If stock is 0, the item is out of stock and cannot be purchased.",
        },
      ],
    },
    {
      id: "shipping",
      label: "Shipping",
      items: [
        {
          q: "How long does shipping take?",
          a: "Orders are typically processed within 1–2 business days. Delivery time depends on destination and carrier.",
        },
        {
          q: "Do you ship internationally?",
          a: "Yes, international shipping may be available depending on your country. Shipping options and costs are shown at checkout.",
        },
        {
          q: "How do you package cards?",
          a: "Singles are protected with sleeves/toploaders and shipped in rigid packaging to reduce the risk of bending or damage.",
        },
      ],
    },
    {
      id: "tracking",
      label: "Tracking",
      items: [
        {
          q: "Will I get a tracking number?",
          a: "If your shipping method includes tracking, you’ll receive a tracking number once the order is dispatched.",
        },
        {
          q: "My tracking hasn’t updated — what now?",
          a: "Tracking can take 24–48 hours to update after pickup. If it still doesn’t move after that, contact support with your order number.",
        },
        {
          q: "Can I change my shipping address after ordering?",
          a: "If the order hasn’t shipped yet, contact support immediately. Once shipped, we may not be able to change the address.",
        },
      ],
    },
    {
      id: "refunds",
      label: "Refunds",
      items: [
        {
          q: "Do you accept returns?",
          a: "Returns may be accepted within a limited window if items are unused and in original condition. Contact support to start a return request.",
        },
        {
          q: "What if my order arrives damaged?",
          a: "Contact support as soon as possible with photos of the packaging and the item. We’ll evaluate and help resolve it.",
        },
        {
          q: "What if I received the wrong card?",
          a: "Contact support with your order number and a photo of the received item. We’ll correct the issue as quickly as possible.",
        },
      ],
    },
    {
      id: "support",
      label: "Support",
      items: [
        {
          q: "How can I contact support?",
          a: "Use the contact page or the support channel provided in the website. Include your order number for faster help.",
        },
        {
          q: "What info should I include in a support request?",
          a: "Order number, product name/ID, and a clear description of the issue. Photos help for damage/condition problems.",
        },
        {
          q: "When do you reply?",
          a: "We usually respond within 24–48 business hours. During peak periods it may take slightly longer.",
        },
      ],
    },
    {
      id: "privacy",
      label: "Privacy",
      items: [
        {
          q: "What data do you collect?",
          a: "We collect only the data needed to process orders and provide support (e.g., contact and shipping info).",
        },
        {
          q: "Do you share my data with third parties?",
          a: "Only with essential services needed to complete your purchase (payment providers, shipping carriers). We don’t sell your data.",
        },
        {
          q: "How can I request deletion of my data?",
          a: "Contact support with your account email and request data deletion. We’ll confirm your identity and proceed where legally possible.",
        },
      ],
    },
  ];

  // holds a string like "shipping-1" meaning sectionId-index
  const [openKey, setOpenKey] = useState(null);

  const toggle = (key) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-[#070A13]" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#3b1b52]/60 via-[#2a0f3a]/40 to-[#4b0f14]/60" />

      <div className="relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="bg-[#1f232a]/80 border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
            <div className="text-center px-6 py-8 bg-[#2a2f38]/80 border-b border-white/10">
              <h1 className="text-[#ffb25a] font-bold text-4xl sm:text-5xl lg:text-6xl">
                FAQ
              </h1>
              <p className="mt-3 text-[#ffb25a]/80 font-medium text-base sm:text-lg lg:text-xl">
                Shipping, tracking, refunds and more.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 lg:p-10">
              <aside className="lg:col-span-4">
                <div className="bg-[#2a2f38]/80 border border-white/10 rounded-2xl shadow-2xl p-4 lg:sticky lg:top-6">
                  <p className="text-[#ffb25a] font-bold text-lg mb-3">
                    Categories
                  </p>

                  <ul className="text-[#ffb25a]/80">
                    {sections.map((s) => (
                      <li key={s.id} className="py-2">
                        <a
                          href={`#${s.id}`}
                          className="block rounded-xl px-3 py-2 hover:bg-white/5 hover:text-[#ffb25a] transition border border-transparent hover:border-white/10"
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>

              <main className="lg:col-span-8 flex flex-col gap-8">
                {sections.map((s) => (
                  <section
                    key={s.id}
                    id={s.id}
                    className="bg-[#1f232a]/80 border border-white/10 rounded-3xl shadow-2xl p-6 scroll-mt-24"
                  >
                    <h2 className="text-[#ffb25a] font-bold text-2xl">
                      {s.label}
                    </h2>

                    <div className="mt-4 flex flex-col gap-3">
                      {s.items.map((it, idx) => {
                        const key = `${s.id}-${idx}`;
                        return (
                          <FaqItem
                            key={key}
                            q={it.q}
                            a={it.a}
                            isOpen={openKey === key}
                            onToggle={() => toggle(key)}
                          />
                        );
                      })}
                    </div>
                  </section>
                ))}
              </main>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FAQ;
