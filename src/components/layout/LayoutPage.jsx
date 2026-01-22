import { Outlet } from "react-router-dom";
import NavBar from "./NavBarPage";
import Footer from "./FooterPage";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { userIn } from "../../redux/action";

function Layout() {
  const dispatch = useDispatch();

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const user = JSON.parse(savedUser);
      if (user?.username) {
        dispatch(userIn(user.username));
      }
    }
  }, [dispatch]);

  return (
    <div>
      <NavBar />
      <Outlet />
      <Footer />
    </div>
  );
}

export default Layout;
