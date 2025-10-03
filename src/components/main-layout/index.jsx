import { Outlet } from "react-router-dom";
import Header from "../header";
import Footer from "../footer";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 p-4">
        <Outlet />
        <Footer />
      </main>
    </div>
  );
};

export default MainLayout;
