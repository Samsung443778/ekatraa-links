export default function EkatraaLinksHub() {
  const links = [
    {
      title: "Ekatraa Customer App",
      url: "https://play.google.com",
      icon: "📱",
    },
    {
      title: "Ekatraa Vendor App",
      url: "https://play.google.com",
      icon: "🛍️",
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
          <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-4xl shadow-lg mb-4">
            🛒
          </div>

          <h1 className="text-4xl font-bold tracking-wide">
            EKATRAA
          </h1>

          <p className="text-zinc-400 mt-2 text-sm md:text-base">
            All important links in one place
          </p>

          <div className="mt-8 space-y-4">
            {links.map((link, index) => (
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
            ))}
          </div>

          <div className="mt-10 text-xs text-zinc-500">
            Powered by Ekatraa
          </div>
        </div>
      </div>
    </div>
  );
}
