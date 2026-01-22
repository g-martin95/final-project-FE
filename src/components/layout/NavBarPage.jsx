import { NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import toast, { Toaster } from "react-hot-toast";
import { LogOut, House, ShoppingCart, User, Sparkles } from "lucide-react";
import { userOut } from "../../redux/action";

function NavBar() {
  const isLogged = useSelector((state) => state.loginReducer.isLogged);
  const user = useSelector((state) => state.loginReducer.user);
  const dispatch = useDispatch();

  const logout = () => {
    dispatch(userOut());
    localStorage.removeItem("user");
    toast("Logout successful");
  };

  // Theme: night blue -> dark gray (NO glow)
  const linkBase =
    "px-3 py-2 rounded-xl transition flex items-center gap-2 text-[#ffb25a] hover:bg-white/5 border border-transparent";
  const activeLink = "bg-white/5 border border-white/10";

  return (
    <>
      <Toaster
        toastOptions={{
          className: "text-2xl",
          style: { background: "#070A13", color: "#ffb25a" },
        }}
      />

      {/* Top bar */}
      <div className="bg-gradient-to-r from-[#070A13]/95 to-[#1b1f27]/90 border-b border-white/10">
        {isLogged ? (
          <p className="px-4 py-3 text-center font-mono text-[#ffb25a]">
            WELCOME <span className="font-bold">{user?.username}</span> — ready
            to find your next mythic?
          </p>
        ) : (
          <p className="px-4 py-3 text-center font-mono text-[#ffb25a]">
            <span className="inline-flex items-center gap-2 justify-center">
              <Sparkles size={18} />
              New singles every week — build your deck today
            </span>
          </p>
        )}
      </div>

      {/* Main nav */}
      <nav className="font-mono font-bold lg:text-2xl">
        <div className="bg-gradient-to-r from-[#070A13]/95 to-[#1b1f27]/90 border-b border-white/10">
          <ul className="mx-auto max-w-6xl px-3 py-2 flex flex-wrap items-center justify-between gap-2">
            {/* Left */}
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? activeLink : ""}`
                }
                aria-label="Home"
              >
                <House size={24} />
              </NavLink>
            </li>

            {/* Center links */}
            <li className="flex flex-wrap items-center gap-2">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? activeLink : ""}`
                }
              >
                About
              </NavLink>

              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? activeLink : ""}`
                }
              >
                Cards
              </NavLink>

              <NavLink
                to="/faq"
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? activeLink : ""}`
                }
              >
                FAQ
              </NavLink>
            </li>

            {/* Right */}
            <li className="flex items-center gap-2">
              {isLogged ? (
                <button
                  type="button"
                  onClick={logout}
                  className={`${linkBase} cursor-pointer`}
                  aria-label="Logout"
                >
                  <LogOut size={24} />
                </button>
              ) : (
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `${linkBase} ${isActive ? activeLink : ""}`
                  }
                  aria-label="Login"
                >
                  <User size={24} />
                </NavLink>
              )}

              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? activeLink : ""}`
                }
                aria-label="Cart"
              >
                <ShoppingCart size={24} />
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default NavBar;
