import { Outlet } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

function UserLayout() {
  return (
    <div className="user-layout">
      <Navbar />
        <Outlet />
        <Footer/>
    
    </div>
  );
}

export default UserLayout;
