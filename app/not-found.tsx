"use client";

export default function NotFound() {
  return (
    <div className="cursor-pointer min-h-screen bg-linear-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-20 left-20 w-72 h-72 bg-white/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-300/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      <div className="relative z-10 max-w-4xl w-full">
        <div className="w-full max-w-4xl min-h-130 md:min-h-145 flex flex-col items-center justify-center text-center gap-8 md:gap-10 backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12 lg:p-16 transform hover:scale-105 transition-all duration-500 hover:shadow-pink-500/50">
          <div>
            <h1 className="text-8xl md:text-9xl lg:text-[12rem] font-bold text-white/90 mb-6 md:mb-8 animate-bounce">
              404
            </h1>
          </div>
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-lg">
              Page Not Found
            </h2>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              Oops! The page you&apos;re looking for seems to have vanished into
              the digital void. Let&apos;s get you back on track.
            </p>
          </div>
          <div className="flex justify-center gap-4 mb-10 h-10">
            <div className="w-3 h-3 bg-white/60 rounded-full animate-ping"></div>
            <div className="w-3 h-3 bg-white/60 rounded-full animate-ping delay-150"></div>
            <div className="w-3 h-3 bg-white/60 rounded-full animate-ping delay-300"></div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              type="button"
              onClick={() => window.history.back()}
              className="group relative h-16 md:h-20 w-full sm:w-72 px-10 md:px-12 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 rounded-2xl text-white font-bold text-xl md:text-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                <svg
                  className="w-6 h-6 md:w-7 md:h-7 transform group-hover:-translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Go Back
              </span>
              <div className="absolute inset-0 bg-linear-to-r from-white/0 via-white/20 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </button>
            <button
              type="button"
              onClick={() => (window.location.href = "/")}
              className="group relative h-16 md:h-20 w-full sm:w-72 px-10 md:px-12 bg-linear-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 backdrop-blur-md border border-white/30 rounded-2xl text-white font-bold text-xl md:text-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                Home Page
                <svg
                  className="w-6 h-6 md:w-7 md:h-7 transform group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
              </span>
              <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </button>
          </div>
          <div className="mt-12 flex justify-center gap-3 h-10">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 bg-white/40 rounded-full hover:bg-white/80 hover:scale-150 transition-all duration-300 cursor-pointer"
                style={{ animationDelay: `${i * 100}ms` }}
              ></div>
            ))}
          </div>
        </div>
        <div className="absolute -top-10 -left-10 w-20 h-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl animate-bounce shadow-xl hidden md:block"></div>
        <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-full animate-bounce delay-500 shadow-xl hidden md:block"></div>
      </div>
      <style jsx>{`
        @keyframes bounce {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-bounce {
          animation: bounce 2s infinite;
        }

        .delay-150 {
          animation-delay: 150ms;
        }

        .delay-300 {
          animation-delay: 300ms;
        }

        .delay-500 {
          animation-delay: 500ms;
        }

        .delay-1000 {
          animation-delay: 1000ms;
        }
      `}</style>
    </div>
  );
}
