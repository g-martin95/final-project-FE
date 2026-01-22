import { useEffect, useMemo } from "react";
import { showLoader, hideLoader, setProducts, itemIn } from "../../redux/action";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Euro, ArrowBigLeft, ShoppingBasket, Plus } from "lucide-react";
import NotFound from "./NotFoundPage";
import toast from "react-hot-toast";

function ProductsDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const dispatch = useDispatch();

  const products = useSelector((state) => state.productsReducer.products);
  const isLogged = useSelector((state) => state.loginReducer.isLogged);
  const cartItems = useSelector((state) => state.cartReducer);

  useEffect(() => {
    if (products.length === 0) {
      const fetching = async () => {
        dispatch(showLoader());
        const request = await fetch("http://localhost:3001/products");
        const response = await request.json();

        dispatch(setProducts(response));
        dispatch(hideLoader());
      };
      fetching();
    }
  }, [dispatch, products]);

  // ✅ Hook must be called before any early return
  const qtyInCart = useMemo(() => {
    const idNum = Number(id);
    const found = cartItems.find((it) => it.id === id || it.id === idNum);
    return Number(found?.quantity ?? 0);
  }, [cartItems, id]);

  const product = products.find((p) => p.id === Number(id) || p.id === id);
  if (!product) return <NotFound />;

  const stock = Number(product.stock ?? 0);

  const outOfStock = stock <= 0;
  const reachedMax = !outOfStock && qtyInCart >= stock;

  const addToCarthandling = () => {
    if (!isLogged) {
      navigate("/login");
      return;
    }

    if (outOfStock) {
      toast.error("Out of stock");
      return;
    }

    if (reachedMax) {
      toast("Max stock reached");
      return;
    }

    dispatch(itemIn(product));
    toast.success("Added to cart");
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-[#070A13]" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#3b1b52]/60 via-[#2a0f3a]/40 to-[#4b0f14]/60" />

      <div className="relative z-10 pb-8">
        <div className="flex justify-around p-4">
          <h1 className="lg:text-4xl text-center font-bold bg-[#1f232a]/80 border border-white/10 text-[#ffb25a] p-6 rounded-4xl shadow-2xl">
            {product.title}
          </h1>
        </div>

        <div className="lg:flex pb-4 justify-around items-start">
          <img
            src={product.image}
            alt={product.title}
            width="300"
            className="!rounded-none m-4 bg-black/10 border border-white/10"
          />

          <div>
            <p className="text-xl text-center font-bold bg-[#1f232a]/80 border border-white/10 text-[#ffb25a]/80 m-4 p-4 rounded-4xl shadow-2xl">
              {product.description}
            </p>

            <div className="text-center mx-4 mb-2 text-[#ffb25a]/80">
              <span className="bg-[#2a2f38]/80 border border-white/10 rounded-2xl px-3 py-2 inline-block">
                Stock: <span className="text-[#ffb25a]">{stock}</span> · In cart:{" "}
                <span className="text-[#ffb25a]">{qtyInCart}</span>
              </span>
            </div>

            <div className="inline-flex justify-center items-center gap-2 bg-[#2a2f38]/80 border border-white/10 text-[#ffb25a] m-4 p-4 rounded-4xl shadow-2xl">
              <button className="p-2 rounded-xl hover:bg-white/5 transition border border-transparent hover:border-white/10">
                <Link to={"/products"} aria-label="Back to products">
                  <ArrowBigLeft size={40} />
                </Link>
              </button>

              <Euro size={40} />
              <p className="p-2 font-bold">{product.price}</p>

              <button
                className={`p-2 rounded-xl transition border border-transparent hover:border-white/10 ${
                  !isLogged || (!outOfStock && !reachedMax)
                    ? "hover:bg-white/5"
                    : "opacity-50 cursor-not-allowed"
                }`}
                onClick={addToCarthandling}
                disabled={isLogged && (outOfStock || reachedMax)}
              >
                {!isLogged ? <ShoppingBasket size={40} /> : <Plus size={40} />}
              </button>
            </div>

            {isLogged && (outOfStock || reachedMax) && (
              <p className="text-center mx-4 text-sm text-[#ffb25a]/70">
                {outOfStock
                  ? "This item is currently out of stock."
                  : "You’ve reached the maximum available stock for this item."}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductsDetails;
