import { Outlet } from "react-router-dom";
import CollectionMenu from "../components/molecules/CollectionMenu";

function Collection() {
  return (
    <div className="py-20 px-6">

        <CollectionMenu />

      <Outlet />
    </div>
  );
}

export default Collection;