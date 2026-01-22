import aboutImg from '../../assets/one-ring.png';

function About() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background base */}
      <div className="absolute inset-0 bg-[#070A13]" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#3b1b52]/60 via-[#2a0f3a]/40 to-[#4b0f14]/60" />

      {/* Content */}
      <div className="relative z-10 p-6 lg:flex justify-around items-start">
        {/* LEFT */}
        <div className="bg-[#1f232a]/80 border border-white/10 rounded-4xl shadow-2xl lg:m-10 max-w-2xl">
          <p className="text-2xl pt-10 pl-10 font-bold text-[#ffb25a] drop-shadow-[0_0_20px_rgba(255,154,60,1)]">
            Who we are
          </p>

          <p className="lg:text-7xl p-10 font-bold text-[#ffb25a] drop-shadow-[0_0_40px_rgba(255,154,60,1)]">
            Your home for
            <br />
            Magic singles,
            <br />
            trades & deals
          </p>

          <p className="p-10 font-semibold leading-relaxed text-[#ffb25a]/80">
            Card Kingdom is a marketplace built for players and collectors.
            We focus on three things:
            <span className="font-bold"> clear card conditions</span>,
            <span className="font-bold"> fair pricing</span> and
            <span className="font-bold"> fast, protected shipping</span>.
            <br /><br />
            Every listing includes set, rarity, color identity and condition (NM / EX / GD).
            Whether you're finishing a deck or hunting a mythic, we keep it simple and safe.
            <br /><br />
            Weekly drops, bundle deals and trade-in options keep the market alive.
          </p>

          <div className="px-10 pb-10 flex flex-wrap gap-3">
            {['Singles', 'Sealed', 'Trade-in', 'Fast Shipping'].map(tag => (
              <span
                key={tag}
                className="bg-[#2a2f38]/80 text-[#ffb25a] px-4 py-2 rounded-2xl font-bold border border-white/10
                           drop-shadow-[0_0_12px_rgba(255,154,60,0.8)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="bg-[#1f232a]/80 border border-white/10 rounded-4xl shadow-2xl m-10">
          <div className="flex justify-center p-6">
            <img
              src={aboutImg}
              alt="The One Ring"
              width={520}
              className="rounded-4xl saturate-90 contrast-95
                         drop-shadow-[0_0_40px_rgba(255,154,60,0.45)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-6 p-6">
            {[
              ['48h', 'Average shipping'],
              ['NM / EX / GD', 'Clear grading'],
              ['830+', 'Collectors'],
              ['10k+', 'Singles listed'],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="bg-[#2a2f38]/80 border border-white/10 rounded-3xl p-4 text-[#ffb25a]
                           drop-shadow-[0_0_18px_rgba(255,154,60,0.8)]"
              >
                <p className="text-3xl font-bold">{title}</p>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
