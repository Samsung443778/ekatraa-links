import { useState } from "react";
import logoUrl from "@assets/Frame_26_(1)_1779385828676.svg";

export default function EkatraaLinksHub() {
  const [showCustomerOptions, setShowCustomerOptions] = useState(false);
  const [showVendorOptions, setShowVendorOptions] = useState(false);

  const links = [
    {
      title: "Ekatraa Customer App",
      icon: "📱",
      isExpandable: true,
      showOptions: showCustomerOptions,
      toggle: () => setShowCustomerOptions(!showCustomerOptions),
    },
    {
      title: "Ekatraa Vendor App",
      icon: "🛍️",
      isExpandable: true,
      showOptions: showVendorOptions,
      toggle: () => setShowVendorOptions(!showVendorOptions),
    },
    {
      title: "Ekatraa Website",
      url: "https://ekatraa.com",
      icon: "🌐",
    },
    {
      title: "All Social Media",
      url: "https://instagram.com",
      icon: "🔗",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-10 relative overflow-hidden">
      <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-20 blur-3xl rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-cyan-500 opacity-20 blur-3xl rounded-full bottom-[-100px] right-[-100px]" />

      <div className="w-full max-w-xl relative z-10">
        <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-3xl shadow-2xl p-8 text-center">
          <img
            src={logoUrl}
            alt="Ekatraa Logo"
            className="w-36 h-36 mx-auto object-contain mb-4 drop-shadow-lg"
          />

          <h1 className="text-4xl font-bold tracking-wide">
            EKATRAA
          </h1>

          <p className="text-zinc-400 mt-2 text-sm md:text-base">
            All important links in one place
          </p>

          <div className="mt-8 space-y-4">
            {links.map((link, index) => {
              if (link.isExpandable) {
                return (
                  <div key={index}>
                    <button
                      onClick={link.toggle}
                      className="group w-full flex items-center justify-between bg-zinc-800 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-purple-600 transition-all duration-300 px-5 py-4 rounded-2xl border border-zinc-700 hover:border-transparent shadow-lg hover:scale-[1.02]"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{link.icon}</span>
                        <span className="font-medium text-lg">
                          {link.title}
                        </span>
                      </div>
                      <span
                        className={`opacity-70 transition-transform duration-300 ${
                          link.showOptions ? "rotate-180" : ""
                        }`}
                      >
                        ↓
                      </span>
                    </button>

                    {link.showOptions && (
                      <div className="mt-2 grid grid-cols-2 gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
                        <a
                          href="https://play.google.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 bg-zinc-800 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-purple-600 transition-all duration-300 px-4 py-3 rounded-xl border border-zinc-700 hover:border-transparent shadow-md hover:scale-[1.02]"
                        >
                          <svg
                            className="w-5 h-5"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M3.18 23.76c.3.17.65.19.97.06l11.4-6.58-2.45-2.45-9.92 8.97zM.29 1.09C.11 1.4 0 1.77 0 2.2v19.6c0 .43.11.8.29 1.11l.06.06 10.98-10.97v-.26L.35 1.03l-.06.06zM20.56 9.7l-2.62-1.52-2.76 2.76 2.76 2.76 2.64-1.52c.75-.43.75-1.05 0-1.48zM3.18.24L14.1 6.82l-2.45 2.45L.35.17c.26-.19.59-.16.83.07z" />
                          </svg>
                          <span className="font-medium">Android</span>
                        </a>
                        <a
                          href="https://apps.apple.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 bg-zinc-800 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-purple-600 transition-all duration-300 px-4 py-3 rounded-xl border border-zinc-700 hover:border-transparent shadow-md hover:scale-[1.02]"
                        >
                          <svg
                            className="w-5 h-5"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                          </svg>
                          <span className="font-medium">iOS</span>
                        </a>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between bg-zinc-800 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-purple-600 transition-all duration-300 px-5 py-4 rounded-2xl border border-zinc-700 hover:border-transparent shadow-lg hover:scale-[1.02]"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{link.icon}</span>
                    <span className="font-medium text-lg">
                      {link.title}
                    </span>
                  </div>
                  <span className="opacity-70 group-hover:translate-x-1 transition-transform">
                    ↗
                  </span>
                </a>
              );
            })}
          </div>

          <div className="mt-10 text-xs text-zinc-500">
            Powered by Ekatraa
          </div>
        </div>
      </div>
    </div>
  );
}
