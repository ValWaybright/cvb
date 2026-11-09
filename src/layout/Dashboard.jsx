import {Outlet} from "react-router-dom";
import Menu from "../components/organisms/Menu";

function Dashboard() {
    return (
    <div className="min-h-screen">
      <Menu />
      <main>
        <div className="container mx-auto px-1 py-3">
          <Outlet />
        </div>
      </main>
    </div>
    );
}
export default Dashboard;