import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { userOut } from "../../redux/action";
import { useNavigate } from "react-router-dom";

function UserDetails() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isLogged = useSelector((state) => state.loginReducer.isLogged);
  const user = useSelector((state) => state.loginReducer.user);

  useEffect(() => {
    if (!isLogged) navigate("/login");
  }, [isLogged, navigate]);

  function handleLogout() {
    dispatch(userOut());
    localStorage.removeItem("user");
    navigate("/");
  }

  if (!isLogged) return null;

  return (
    <div className="p-6 m-6 flex flex-col items-center">
      <div className="bg-[#f7f1ec] shadow-2xl p-6 rounded-3xl w-full max-w-xl">
        <h1 className="text-3xl font-semibold mb-4">User Details</h1>

        <p className="text-xl">
          Logged as: <span className="font-semibold">{user?.username}</span>
        </p>

        <button
          onClick={handleLogout}
          className="mt-6 rounded-2xl bg-[#4c6342] text-[#d7e5d3] p-2 hover:text-black cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default UserDetails;
