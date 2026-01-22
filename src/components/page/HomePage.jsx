import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, Zap, Shield, ArrowRight, Search } from "lucide-react";

// ✅ Upcoming background images (put them in: src/assets/precons/)
import azoriusImg from "../../assets/precons/azorius.jpg";
import golgariImg from "../../assets/precons/golgari.jpg";
import rakdosImg from "../../assets/precons/rakdos.jpg";
import selesnyaImg from "../../assets/precons/selesnya.jpg";
import dimirImg from "../../assets/precons/dimir.jpg";

function HomePage() {
  const navigate = useNavigate();

  const theme = {
    pageWrap: "relative min-h-screen overflow-hidden",
    bgBase: "absolute inset-0 bg-[#070A13]",
    bgGrad:
      "absolute inset-0 bg-gradient-to-br from-[#3b1b52]/60 via-[#2a0f3a]/40 to-[#4b0f14]/60",
    content: "relative z-10",
    panel: "bg-[#1f232a]/80 border border-white/10 rounded-3xl shadow-2xl",
    box: "bg-[#2a2f38]/80 border border-white/10 rounded-2xl",
    title: "text-[#ffb25a] font-bold",
    text: "text-[#ffb25a]/80",
    glow:
      "hover:shadow-[0_0_22px_rgba(255,178,90,0.25)] hover:border-white/20 transition",
    btn:
      "bg-[#2a2f38]/80 border border-white/10 text-[#ffb25a] rounded-xl px-5 py-3 hover:bg-white/5 transition",
    btnGlow:
      "bg-[#2a2f38]/80 border border-white/10 text-[#ffb25a] rounded-xl px-5 py-3 hover:bg-white/5 hover:shadow-[0_0_26px_rgba(255,178,90,0.30)] hover:border-white/20 transition",
  };

  const upcoming = useMemo(
    () => [
      {
        name: "Azorius — Control Authority",
        colors: "WU",
        date: "Coming Soon",
        tagline: "Control tools + evasive finishers.",
        bg: azoriusImg,
      },
      {
        name: "Golgari — Grave Reclaimer",
        colors: "BG",
        date: "Coming Soon",
        tagline: "Recursion, value, and death triggers.",
        bg: golgariImg,
      },
      {
        name: "Rakdos — Chaos Aggro",
        colors: "BR",
        date: "Coming Soon",
        tagline: "Explosive turns and sacrifice synergy.",
        bg: rakdosImg,
      },
      {
        name: "Selesnya — Token Swarm",
        colors: "GW",
        date: "Coming Soon",
        tagline: "Go wide, pump, and overwhelm.",
        bg: selesnyaImg,
      },
      {
        name: "Dimir — Deep Schemes",
        colors: "UB",
        date: "Coming Soon",
        tagline: "Tricks, draw, and evasive threats.",
        bg: dimirImg,
      },
    ],
    []
  );

  const openScryfall = () => {
    window.open("https://scryfall.com", "_blank", "noopener,noreferrer");
  };

  return (
    <div className={theme.pageWrap}>
      <div className={theme.bgBase} />
      <div className={theme.bgGrad} />

      <div className={theme.content}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          {/* HERO */}
          <div className={`${theme.panel} ${theme.glow} p-7 sm:p-10`}>
            <div className="flex flex-col gap-4">
              <p className="inline-flex items-center gap-2 text-[#ffb25a]/80">
                <Sparkles className="w-5 h-5" />
                Magic Singles • Commander • Staples
              </p>

              <h1 className={`${theme.title} text-4xl sm:text-5xl lg:text-6xl`}>
                Find the exact card you need.
              </h1>

              <p className={`${theme.text} text-base sm:text-lg max-w-3xl`}>
                Browse curated singles by set, rarity and color. Build faster,
                upgrade smarter, and keep your Commander deck sharp.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mt-2">
                <button
                  onClick={() => navigate("/products")}
                  className={theme.btnGlow}
                >
                  <span className="inline-flex items-center gap-2">
                    Browse Singles <ArrowRight className="w-5 h-5" />
                  </span>
                </button>

                <button onClick={openScryfall} className={theme.btn}>
                  <span className="inline-flex items-center gap-2">
                    Search on Scryfall <Search className="w-5 h-5" />
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* FEATURES */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">
            <div className={`${theme.box} ${theme.glow} p-6`}>
              <p className={`${theme.title} text-xl flex items-center gap-2`}>
                <Zap className="w-5 h-5" /> Fast browsing
              </p>
              <p className={`${theme.text} mt-2`}>
                Filters by set, rarity, color and availability to find cards
                quickly.
              </p>
            </div>

            <div className={`${theme.box} ${theme.glow} p-6`}>
              <p className={`${theme.title} text-xl flex items-center gap-2`}>
                <Shield className="w-5 h-5" /> Stock-aware cart
              </p>
              <p className={`${theme.text} mt-2`}>
                Quantities are capped by stock to avoid overselling—clean and
                reliable.
              </p>
            </div>

            <div className={`${theme.box} ${theme.glow} p-6`}>
              <p className={`${theme.title} text-xl flex items-center gap-2`}>
                <Sparkles className="w-5 h-5" /> Commander-ready
              </p>
              <p className={`${theme.text} mt-2`}>
                Staples, synergy picks, and upcoming precons showcase built for
                players.
              </p>
            </div>
          </div>

          {/* UPCOMING PRECONS */}
          <div className="mt-10">
            <div className="flex items-end justify-between gap-4 mb-4">
              <div>
                <h2 className={`${theme.title} text-2xl sm:text-3xl`}>
                  Upcoming Commander Precons
                </h2>
                <p className={theme.text}>
                  A sneak peek at what’s coming next. (Preview only)
                </p>
              </div>

              <div className={`${theme.text} text-sm hidden sm:block`}>
                Tip: scroll →
              </div>
            </div>

            <div className={`${theme.panel} p-4 ${theme.glow}`}>
              <div className="flex gap-4 overflow-x-auto pb-2">
                {upcoming.map((p, idx) => (
                  <div
                    key={idx}
                    className={`${theme.box} ${theme.glow} min-w-[260px] p-5 relative overflow-hidden`}
                  >
                    {/* ✅ Background image with transparency */}
                    <div
                      className="absolute inset-0 opacity-85"
                      style={{
                        backgroundImage: `url(${p.bg})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />

                    {/* ✅ Dark overlay so text stays readable */}
                    <div className="absolute inset-0 bg-black/55" />

                    {/* Content on top */}
                    <div className="relative z-10">
                      <div className="flex items-start justify-between gap-3">
                        <p className={`${theme.title} text-lg`}>{p.name}</p>
                        <span className="text-xs px-2 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-200">
                          COMING SOON
                        </span>
                      </div>

                      <p className={`${theme.text} mt-2`}>{p.tagline}</p>

                      <div className="mt-4 flex flex-wrap gap-2 text-sm">
                        <span className={`${theme.box} px-2 py-1 rounded-full`}>
                          <span className={theme.text}>Colors: </span>
                          <span className="text-[#ffb25a]">{p.colors}</span>
                        </span>

                        <span className={`${theme.box} px-2 py-1 rounded-full`}>
                          <span className={theme.text}>{p.date}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SPECIAL DEALS */}
          <div className="mt-10">
            <div className={`${theme.panel} ${theme.glow} p-7 sm:p-8`}>
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                <div>
                  <h2 className={`${theme.title} text-2xl sm:text-3xl`}>
                    Special Deals
                  </h2>
                  <p className={`${theme.text} mt-2 max-w-2xl`}>
                    Limited-time discounts on selected singles. Great for
                    upgrades, staples and last-minute deck fixes.
                  </p>
                </div>

                <button
                  onClick={() => navigate("/products")}
                  className={theme.btnGlow}
                >
                  <span className="inline-flex items-center gap-2">
                    View Deals <ArrowRight className="w-5 h-5" />
                  </span>
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">
                <div className={`${theme.box} ${theme.glow} p-5`}>
                  <p className={theme.title}>Bundle Pick</p>
                  <p className={`${theme.text} mt-1`}>
                    Commander staples selection — save up to 15%.
                  </p>
                </div>
                <div className={`${theme.box} ${theme.glow} p-5`}>
                  <p className={theme.title}>Weekly Drop</p>
                  <p className={`${theme.text} mt-1`}>
                    Rotating singles on discount — while stock lasts.
                  </p>
                </div>
                <div className={`${theme.box} ${theme.glow} p-5`}>
                  <p className={theme.title}>Clearance</p>
                  <p className={`${theme.text} mt-1`}>
                    Last copies & oddities — quick grabs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* SCRYFALL CTA */}
          <div className="mt-10">
            <div className={`${theme.box} ${theme.glow} p-7 sm:p-8 text-center`}>
              <h2 className={`${theme.title} text-2xl sm:text-3xl`}>
                Looking for a specific card?
              </h2>
              <p className={`${theme.text} mt-2`}>
                Use Scryfall to search any card instantly, then come back and
                browse our singles.
              </p>

              <div className="mt-5 flex justify-center">
                <button onClick={openScryfall} className={theme.btnGlow}>
                  <span className="inline-flex items-center gap-2">
                    Open Scryfall <Search className="w-5 h-5" />
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* MINI FOOTER LINKS */}
          <div className="mt-10 text-center text-sm text-[#ffb25a]/60">
            <p>
              <Link className="hover:text-[#ffb25a] transition" to="/faq">
                FAQ
              </Link>{" "}
              ·{" "}
              <Link className="hover:text-[#ffb25a] transition" to="/faq#privacy">
                Privacy
              </Link>{" "}
              ·{" "}
              <Link className="hover:text-[#ffb25a] transition" to="/faq#support">
                Support
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
