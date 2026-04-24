import Footer from "@components/Footer/Footer";
import Header from "@components/Header/Header";
import { Outlet, useLocation, useNavigate } from "react-router";
import "../../index.css";
import { useEffect } from "react";
import useUserStore from "@src/components/Store/UseAuthStore";

function RootLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, isLoggedIn } = useUserStore();

  const getAuth = () => {
    if (isLoggedIn() && ["Admin", "Sub Admin"].includes(user?.role?.name)) {
      navigate("/admin/dashboard", { replace: true });
    }
  };

  useEffect(() => {
    getAuth();
  }, [isLoggedIn, pathname]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <div className="overflow-x-hidden">
        <Header />
        <Outlet />
        <Footer />
      </div>
    </>
  );
}

export default RootLayout;
