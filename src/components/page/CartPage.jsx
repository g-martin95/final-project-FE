/* eslint-disable no-unused-vars */
import { useSelector, useDispatch } from "react-redux";
import { Plus, Minus, Euro, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { itemIn, itemOut, cartOut } from "../../redux/action";

function Cart() {
  const items = useSelector((state) => state.cartReducer);
  const dispatch = useDispatch();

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
    iconBtn:
      "p-2 rounded-xl hover:bg-white/5 transition border border-transparent hover:border-white/10 disabled:opacity-50 disabled:cursor-not-allowed",
  };

  const onIncrement = (item) => {
    const stock = Number(item.stock ?? 0);
    const qty = Number(item.quantity ?? 0);

    if (stock <= 0) {
      toast.error("Out of stock");
      return;
    }

    if (qty >= stock) {
      toast("Max stock reached");
      return;
    }

    dispatch(itemIn(item));
  };

  const onDecrement = (id, qty) => {
    if (Number(qty ?? 0) <= 1) return; // opzionale: se vuoi, qui puoi invece rimuoverlo direttamente
    dispatch(itemOut(id));
  };

  return (
    <div className={theme.pageWrap}>
      <div className={theme.bgBase} />
      <div className={theme.bgGrad} />

      <div className={theme.content}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div className={`${theme.panel} p-6 sm:p-8`}>
            <div className="mb-6">
              <h1 className={`${theme.title} text-3xl sm:text-4xl`}>Cart</h1>
              <p className={theme.text}>
                Review your items and quantities before checkout.
              </p>
            </div>

            {items.length === 0 ? (
              <div className={`${theme.box} p-8 text-center`}>
                <p className={`${theme.title} text-2xl sm:text-3xl`}>
                  The cart is empty!
                </p>
                <p className={`mt-2 ${theme.text}`}>
                  Add some singles from the Products page.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {items.map((item) => {
                  const stock = Number(item.stock ?? 0);
                  const qty = Number(item.quantity ?? 0);
                  const reachedMax = stock > 0 && qty >= stock;
                  const out = stock <= 0;

                  return (
                    <div key={item.id} className={`${theme.panel} p-5`}>
                      <div className="flex flex-col sm:flex-row gap-5">
                        <img
                          className="rounded-2xl bg-black/10 border border-white/10 object-contain w-full sm:w-40 h-56 sm:h-40"
                          src={item.image}
                          alt={item.title}
                        />

                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-4">
                            <h2 className={`${theme.title} text-xl sm:text-2xl`}>
                              {item.title}
                            </h2>

                            <button
                              className={theme.iconBtn}
                              onClick={() => dispatch(cartOut(item.id))}
                              aria-label="Remove item"
                              title="Remove"
                            >
                              <Trash2 className="text-[#ffb25a]" />
                            </button>
                          </div>

                          {item.description ? (
                            <p className={`mt-2 ${theme.text}`}>
                              {item.description}
                            </p>
                          ) : null}

                          <div className="mt-4 flex flex-wrap items-center gap-3">
                            {/* Qty controls */}
                            <div className={`${theme.box} px-3 py-2 flex items-center gap-3`}>
                              <button
                                className={theme.iconBtn}
                                onClick={() => onDecrement(item.id, qty)}
                                disabled={qty <= 1}
                                aria-label="Decrease quantity"
                                title="Decrease"
                              >
                                <Minus className="text-[#ffb25a]" />
                              </button>

                              <span className={`${theme.title} text-lg`}>
                                {qty}
                              </span>

                              <button
                                className={theme.iconBtn}
                                onClick={() => onIncrement(item)}
                                disabled={out || reachedMax}
                                aria-label="Increase quantity"
                                title={
                                  out
                                    ? "Out of stock"
                                    : reachedMax
                                    ? "Max stock reached"
                                    : "Increase"
                                }
                              >
                                <Plus className="text-[#ffb25a]" />
                              </button>
                            </div>

                            {/* Stock badge */}
                            <span className={`${theme.box} px-3 py-2 ${theme.text}`}>
                              Stock: <span className="text-[#ffb25a]">{stock}</span>
                            </span>

                            {out ? (
                              <span className="px-3 py-2 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-200">
                                Out of stock
                              </span>
                            ) : reachedMax ? (
                              <span className="px-3 py-2 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-200">
                                Max reached
                              </span>
                            ) : null}

                            {/* Price */}
                            <span className={`${theme.box} px-3 py-2 flex items-center gap-2`}>
                              <Euro className="text-[#ffb25a]" />
                              <span className={theme.title}>{item.price}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
