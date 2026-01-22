/* eslint-disable no-unused-vars */
import toast from "react-hot-toast";
import { useState } from "react";
import { userIn } from "../../redux/action";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const failToast = (msg = "Login error") => toast.error(msg);
  const successToast = () => toast.success("Login successful");

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;

    const u = name.trim();
    const p = password.trim();

    if (!u || !p) {
      failToast("Insert username and password");
      return;
    }

    setLoading(true);

    // frontend-only: demo auth
    const ok =
      (u === "user" && p === "user") || (u === "admin" && p === "admin");

    if (ok) {
      dispatch(userIn(u));
      localStorage.setItem("user", JSON.stringify({ username: u }));
      successToast();
      setName("");
      setPassword("");
      navigate("/");
    } else {
      failToast("Wrong credentials");
      setPassword("");
    }

    setLoading(false);
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-[#070A13]" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#3b1b52]/60 via-[#2a0f3a]/40 to-[#4b0f14]/60" />

      <div className="relative z-10">
        <div className="max-w-md mx-auto px-4 sm:px-6 py-12">
          <div className="bg-[#1f232a]/80 border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
            <div className="px-6 py-8 text-center bg-[#2a2f38]/80 border-b border-white/10">
              <h1 className="text-[#ffb25a] font-bold text-3xl sm:text-4xl">
                Login
              </h1>
              <p className="mt-2 text-[#ffb25a]/80 text-sm sm:text-base">
                Frontend demo login for the exam.
              </p>
            </div>

            <div className="p-6">
              <div className="mb-6 bg-[#2a2f38]/80 border border-white/10 rounded-2xl p-4">
                <p className="text-[#ffb25a] font-semibold">Demo credentials</p>
                <p className="text-[#ffb25a]/80 text-sm mt-1">
                  user / user — admin / admin
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-[#ffb25a]/80 text-sm mb-2">
                    Username
                  </label>
                  <input
                    className="w-full bg-[#2a2f38]/80 border border-white/10 text-[#ffb25a] rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-[#ffb25a]/30"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter username"
                    autoComplete="username"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block text-[#ffb25a]/80 text-sm mb-2">
                    Password
                  </label>
                  <div className="flex gap-2">
                    <input
                      className="w-full bg-[#2a2f38]/80 border border-white/10 text-[#ffb25a] rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-[#ffb25a]/30"
                      type={showPw ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      autoComplete="current-password"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((v) => !v)}
                      className="bg-[#2a2f38]/80 border border-white/10 text-[#ffb25a] rounded-xl px-4 py-2 hover:bg-white/5 transition disabled:opacity-60"
                      disabled={loading}
                    >
                      {showPw ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 bg-[#2a2f38]/80 border border-white/10 text-[#ffb25a] rounded-xl px-4 py-3 hover:bg-white/5 transition disabled:opacity-60 disabled:cursor-not-allowed"
                  disabled={loading}
                >
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>

            
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
