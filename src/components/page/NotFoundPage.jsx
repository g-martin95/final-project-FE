import chowchowImg from "../../assets/goblin.png";

function NotFound() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background like Products */}
      <div className="absolute inset-0 bg-[#070A13]" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#3b1b52]/60 via-[#2a0f3a]/40 to-[#4b0f14]/60" />

      <div className="relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
          <div className="bg-[#1f232a]/80 border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="text-center px-6 py-8 bg-[#2a2f38]/80 border-b border-white/10">
              <h1 className="text-[#ffb25a] font-bold text-3xl sm:text-4xl lg:text-5xl">
                Oops… something went wrong
              </h1>
              <p className="mt-3 text-[#ffb25a]/80 text-base sm:text-lg">
                Apparently we&apos;ve been overrun by goblins.
              </p>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-10 flex flex-col items-center gap-6">
              <div className="bg-[#2a2f38]/80 border border-white/10 rounded-2xl px-6 py-4 text-center">
                <p className="text-[#ffb25a]/80 text-base sm:text-lg">
                  “I ate the result you were looking for.”
                </p>
              </div>

              <img
                src={chowchowImg}
                alt="Goblins"
                className="w-40 sm:w-52 md:w-60 object-contain rounded-2xl bg-black/10 border border-white/10"
              />

              <p className="text-[#ffb25a]/70 text-sm sm:text-base text-center max-w-2xl">
                If this keeps happening, try refreshing the page or go back and
                search again.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
