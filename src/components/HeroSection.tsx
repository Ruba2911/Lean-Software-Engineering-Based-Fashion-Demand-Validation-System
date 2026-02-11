export function HeroSection() {
  return (
    <div className="relative h-[70vh] min-h-[500px] overflow-hidden bg-gradient-to-br from-[#1A2332] via-[#2A3544] to-[#1A2332]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI0ZGRiIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==')]"></div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F2A59D]/20 via-transparent to-[#FFCDB8]/20"></div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl animate-fade-in">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              You Decide.
              <br />
              We Create.
            </h1>
            <p className="text-xl sm:text-2xl text-white/80 mb-8 leading-relaxed">
              Vote for designs you love. Pre-order with confidence.
              <br />
              Zero waste, maximum style.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#designs"
                className="px-8 py-4 bg-gradient-to-r from-[#F2A59D] to-[#FFCDB8] text-[#1A2332] rounded-full hover:shadow-xl transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
              >
                <span>Explore Designs</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
              <div className="px-6 py-4 bg-white/10 backdrop-blur-md text-white rounded-full border border-white/20">
                <span className="text-sm tracking-wide">✓ Sustainable Fashion Movement</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-br from-[#F2A59D]/30 to-[#FFCDB8]/30 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-32 left-32 w-40 h-40 bg-gradient-to-br from-[#FFCDB8]/20 to-[#F2A59D]/20 rounded-full blur-3xl" style={{ animation: 'float 4s ease-in-out infinite' }}></div>
    </div>
  );
}
