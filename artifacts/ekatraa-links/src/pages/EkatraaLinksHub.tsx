import { useState } from "react";
import logoUrl from "@assets/Frame_26_(1)_1779385828676.svg";

const IconSmartphone = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);

const IconStore = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 01-8 0" />
  </svg>
);

const IconGlobe = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
  </svg>
);

const IconSupport = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M3 18v-6a9 9 0 0118 0v6" />
    <path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z" />
  </svg>
);

const IconShare = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

function LinkIcon({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF0000] to-[#FF7700] flex items-center justify-center shadow-md flex-shrink-0">
      {children}
    </div>
  );
}

export default function EkatraaLinksHub() {
  const [showCustomerOptions, setShowCustomerOptions] = useState(false);
  const [showVendorOptions, setShowVendorOptions] = useState(false);
  const [showSocialOptions, setShowSocialOptions] = useState(false);
  const [showSupportOptions, setShowSupportOptions] = useState(false);

  const links = [
    {
      title: "Ekatraa Customer App",
      icon: <IconSmartphone />,
      isExpandable: true,
      type: "app",
      showOptions: showCustomerOptions,
      toggle: () => setShowCustomerOptions(!showCustomerOptions),
    },
    {
      title: "Ekatraa Vendor App",
      icon: <IconStore />,
      isExpandable: true,
      type: "app",
      showOptions: showVendorOptions,
      toggle: () => setShowVendorOptions(!showVendorOptions),
    },
    {
      title: "Ekatraa Website",
      url: "https://ekatraa.in",
      icon: <IconGlobe />,
    },
    {
      title: "All Social Media",
      icon: <IconShare />,
      isExpandable: true,
      type: "social",
      showOptions: showSocialOptions,
      toggle: () => setShowSocialOptions(!showSocialOptions),
    },
    {
      title: "Support",
      icon: <IconSupport />,
      isExpandable: true,
      type: "support",
      showOptions: showSupportOptions,
      toggle: () => setShowSupportOptions(!showSupportOptions),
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
                      className="group w-full flex items-center justify-between bg-zinc-800 hover:bg-gradient-to-r hover:from-[#FF0000] hover:to-[#FF7700] transition-all duration-300 px-4 py-3.5 rounded-2xl border border-zinc-700 hover:border-transparent shadow-lg hover:scale-[1.02]"
                    >
                      <div className="flex items-center gap-4">
                        <LinkIcon>{link.icon}</LinkIcon>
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

                    {link.showOptions && link.type === "app" && (
                      <div className="mt-2 grid grid-cols-2 gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
                        <a
                          href="https://play.google.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 bg-zinc-800 hover:bg-gradient-to-r hover:from-[#FF0000] hover:to-[#FF7700] transition-all duration-300 px-4 py-3 rounded-xl border border-zinc-700 hover:border-transparent shadow-md hover:scale-[1.02]"
                        >
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M3.18 23.76c.3.17.65.19.97.06l11.4-6.58-2.45-2.45-9.92 8.97zM.29 1.09C.11 1.4 0 1.77 0 2.2v19.6c0 .43.11.8.29 1.11l.06.06 10.98-10.97v-.26L.35 1.03l-.06.06zM20.56 9.7l-2.62-1.52-2.76 2.76 2.76 2.76 2.64-1.52c.75-.43.75-1.05 0-1.48zM3.18.24L14.1 6.82l-2.45 2.45L.35.17c.26-.19.59-.16.83.07z" />
                          </svg>
                          <span className="font-medium">Android</span>
                        </a>
                        <a
                          href="https://apps.apple.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 bg-zinc-800 hover:bg-gradient-to-r hover:from-[#FF0000] hover:to-[#FF7700] transition-all duration-300 px-4 py-3 rounded-xl border border-zinc-700 hover:border-transparent shadow-md hover:scale-[1.02]"
                        >
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                          </svg>
                          <span className="font-medium">iOS</span>
                        </a>
                      </div>
                    )}

                    {link.showOptions && link.type === "support" && (
                      <div className="mt-2 grid grid-cols-2 gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
                        <a
                          href="mailto:care@ekatraa.in"
                          className="flex flex-col items-center justify-center gap-1.5 bg-zinc-800 hover:bg-gradient-to-r hover:from-[#FF0000] hover:to-[#FF7700] transition-all duration-300 px-3 py-3 rounded-xl border border-zinc-700 hover:border-transparent shadow-md hover:scale-[1.02]"
                        >
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                          </svg>
                          <span className="font-medium text-sm">Email Us</span>
                        </a>
                        <a
                          href="tel:+919830214489"
                          className="flex flex-col items-center justify-center gap-1.5 bg-zinc-800 hover:bg-gradient-to-r hover:from-[#FF0000] hover:to-[#FF7700] transition-all duration-300 px-3 py-3 rounded-xl border border-zinc-700 hover:border-transparent shadow-md hover:scale-[1.02]"
                        >
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .9h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                          </svg>
                          <span className="font-medium text-sm">Call Us</span>
                        </a>
                        <a
                          href="https://wa.me/919830214489"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="col-span-2 flex flex-col items-center justify-center gap-1.5 bg-zinc-800 hover:bg-[#25D366] transition-all duration-300 px-3 py-3 rounded-xl border border-zinc-700 hover:border-transparent shadow-md hover:scale-[1.02]"
                        >
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                          </svg>
                          <span className="font-medium text-sm">WhatsApp</span>
                        </a>
                      </div>
                    )}

                    {link.showOptions && link.type === "social" && (
                      <div className="mt-2 grid grid-cols-2 gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
                        <a
                          href="https://www.instagram.com/ekatraa.in?igsh=MWJlcWtzZDBmMW1kaw%3D%3D&utm_source=qr"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center justify-center gap-1.5 bg-zinc-800 hover:bg-gradient-to-br hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#FCB045] transition-all duration-300 px-3 py-3 rounded-xl border border-zinc-700 hover:border-transparent shadow-md hover:scale-[1.02]"
                        >
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                          </svg>
                          <span className="font-medium text-sm">Instagram</span>
                        </a>
                        <a
                          href="https://www.facebook.com/share/1DTy4jTe29/?mibextid=wwXIfr"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center justify-center gap-1.5 bg-zinc-800 hover:bg-[#1877F2] transition-all duration-300 px-3 py-3 rounded-xl border border-zinc-700 hover:border-transparent shadow-md hover:scale-[1.02]"
                        >
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                          </svg>
                          <span className="font-medium text-sm">Facebook</span>
                        </a>
                        <a
                          href="https://www.linkedin.com/company/ekatraabhubanswar-in/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center justify-center gap-1.5 bg-zinc-800 hover:bg-[#0A66C2] transition-all duration-300 px-3 py-3 rounded-xl border border-zinc-700 hover:border-transparent shadow-md hover:scale-[1.02]"
                        >
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                          </svg>
                          <span className="font-medium text-sm">LinkedIn</span>
                        </a>
                        <a
                          href="https://youtube.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-col items-center justify-center gap-1.5 bg-zinc-800 hover:bg-[#FF0000] transition-all duration-300 px-3 py-3 rounded-xl border border-zinc-700 hover:border-transparent shadow-md hover:scale-[1.02]"
                        >
                          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                          </svg>
                          <span className="font-medium text-sm">YouTube</span>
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
                  className="group flex items-center justify-between bg-zinc-800 hover:bg-gradient-to-r hover:from-[#FF0000] hover:to-[#FF7700] transition-all duration-300 px-4 py-3.5 rounded-2xl border border-zinc-700 hover:border-transparent shadow-lg hover:scale-[1.02]"
                >
                  <div className="flex items-center gap-4">
                    <LinkIcon>{link.icon}</LinkIcon>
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
