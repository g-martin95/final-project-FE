import { useEffect, useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, NotebookPen } from "lucide-react";
import MoonLoader from "react-spinners/MoonLoader";
import { showLoader, hideLoader, setProducts } from "../../redux/action";
import { useDispatch, useSelector } from "react-redux";
import NotFound from "./NotFoundPage";

function Products() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [objects, setObjects] = useState([]);
  const [isError, setIsError] = useState(false);

  // Magic filters
  const [category, setCategory] = useState("all");
  const [setCode, setSetCode] = useState("all");
  const [rarity, setRarity] = useState("all");
  const [color, setColor] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);

  const { user, isLogged } = useSelector((state) => state.loginReducer);
  const isAdmin = isLogged && user?.username === "admin";

  const loading = useSelector((state) => state.loadingReducer.loading);

  // Theme (About-like background, NO glow)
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
    input:
      "w-full bg-[#2a2f38]/80 border border-white/10 text-[#ffb25a] rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-[#ffb25a]/30",
    button:
      "bg-[#2a2f38]/80 border border-white/10 text-[#ffb25a] rounded-xl px-4 py-2 hover:bg-white/5 transition",
    iconBtn:
      "p-2 rounded-xl hover:bg-white/5 transition border border-transparent hover:border-white/10",
  };

  useEffect(() => {
    const fetchProducts = async () => {
      dispatch(showLoader());
      try {
        const res = await fetch("http://localhost:3001/products");
        const data = await res.json();
        setObjects(data);
        dispatch(setProducts(data));
      } catch {
        setIsError(true);
      } finally {
        dispatch(hideLoader());
      }
    };

    fetchProducts();
  }, [dispatch]);

  const categories = useMemo(
    () => ["all", ...new Set(objects.map((o) => o.category).filter(Boolean))],
    [objects]
  );

  const sets = useMemo(
    () => ["all", ...new Set(objects.map((o) => o.set).filter(Boolean))],
    [objects]
  );

  const rarities = useMemo(
    () => ["all", ...new Set(objects.map((o) => o.rarity).filter(Boolean))],
    [objects]
  );

  const filteredObjects = useMemo(() => {
    return objects.filter((obj) => {
      if (category !== "all" && obj.category !== category) return false;
      if (setCode !== "all" && obj.set !== setCode) return false;
      if (rarity !== "all" && obj.rarity !== rarity) return false;

      if (color !== "all") {
        const colors = Array.isArray(obj.colors) ? obj.colors : [];
        if (color === "C" && colors.length !== 0) return false;
        if (color !== "C" && !colors.includes(color)) return false;
      }

      if (inStockOnly && Number(obj.stock ?? 0) <= 0) return false;

      return true;
    });
  }, [objects, category, setCode, rarity, color, inStockOnly]);

  const formatPrice = (v) => Number(v).toFixed(2);

  // Badge styles (readable on dark background)
  const rarityBadge = (r) => {
    if (!r) return "bg-white/10 text-[#ffb25a]";
    const rr = String(r).toLowerCase();
    if (rr.includes("mythic")) return "bg-amber-500/20 text-amber-200";
    if (rr.includes("rare")) return "bg-purple-500/20 text-purple-200";
    if (rr.includes("uncommon")) return "bg-sky-500/20 text-sky-200";
    return "bg-white/10 text-[#ffb25a]";
  };

  if (isError) return <NotFound />;

  return (
    <div className={theme.pageWrap}>
      <div className={theme.bgBase} />
      <div className={theme.bgGrad} />

      <div className={theme.content}>
        {/* Filters Header */}
        <div className="border-b border-white/10">
          <div className="max-w-6xl mx-auto p-4">
            <div className={`${theme.panel} p-4`}>
              <div className="flex flex-col gap-2 mb-4">
                <h1 className={`${theme.title} text-3xl`}>Magic Singles</h1>
                <p className={theme.text}>
                  Browse cards by set, rarity, color and availability.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 items-center">
                <select
                  className={theme.input}
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                <select
                  className={theme.input}
                  value={setCode}
                  onChange={(e) => setSetCode(e.target.value)}
                >
                  {sets.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                <select
                  className={theme.input}
                  value={rarity}
                  onChange={(e) => setRarity(e.target.value)}
                >
                  {rarities.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>

                <select
                  className={theme.input}
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                >
                  <option value="all">All colors</option>
                  <option value="W">W</option>
                  <option value="U">U</option>
                  <option value="B">B</option>
                  <option value="R">R</option>
                  <option value="G">G</option>
                  <option value="C">Colorless</option>
                </select>

                <label className={`flex items-center gap-2 ${theme.text}`}>
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                  />
                  In stock
                </label>

                {isAdmin ? (
                  <button
                    onClick={() => navigate("/addproducts")}
                    className={theme.button}
                  >
                    Add card
                  </button>
                ) : (
                  <div />
                )}
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center py-20">
            <MoonLoader color="#ffb25a" size={80} />
            <p className={`mt-6 text-2xl ${theme.title}`}>Loading cards...</p>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto p-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredObjects.map((obj) => {
              const stock = Number(obj.stock ?? 0);
              const out = stock <= 0;

              return (
                <div key={obj.id} className={`${theme.panel} p-4`}>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className={`${theme.title} text-lg leading-snug`}>
                      {obj.title}
                    </h3>

                    <span
                      className={`inline-block px-2 py-1 rounded-full text-xs ${rarityBadge(
                        obj.rarity
                      )}`}
                      title="Rarity"
                    >
                      {obj.rarity ?? "—"}
                    </span>
                  </div>

                  <div className={`mt-2 text-sm flex flex-wrap gap-2 ${theme.text}`}>
                    {obj.set ? (
                      <span className={`${theme.box} px-2 py-1 rounded-full`}>
                        Set: {obj.set}
                      </span>
                    ) : null}

                    {obj.condition ? (
                      <span className={`${theme.box} px-2 py-1 rounded-full`}>
                        Cond: {obj.condition}
                      </span>
                    ) : null}

                    <span className={`${theme.box} px-2 py-1 rounded-full`}>
                      Stock: {stock}
                    </span>

                    {out ? (
                      <span className="px-2 py-1 rounded-full bg-red-500/15 border border-red-500/30 text-red-200">
                        Out of stock
                      </span>
                    ) : null}
                  </div>

                  <img
                    src={obj.image}
                    alt={obj.title}
                    className="mt-4 h-60 w-full object-contain rounded-2xl bg-black/10"
                  />

                  <div className="flex justify-between items-center mt-4">
                    <p className={theme.title}>€ {formatPrice(obj.price)}</p>

                    <div className="flex gap-2">
                      {isAdmin && (
                        <Link
                          to={`/productsModify/${obj.id}`}
                          className={theme.iconBtn}
                          aria-label="Edit"
                          title="Edit"
                        >
                          <NotebookPen className="text-[#ffb25a]" />
                        </Link>
                      )}
                      <Link
                        to={`/products/${obj.id}`}
                        className={theme.iconBtn}
                        aria-label="View"
                        title="View"
                      >
                        <Eye className="text-[#ffb25a]" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {filteredObjects.length === 0 && !loading && (
          <p className={`text-center py-10 ${theme.text}`}>
            No cards match your filters.
          </p>
        )}
      </div>
    </div>
  );
}

export default Products;
