import { Outlet } from "react-router-dom";
import PrivateHeaderComponent from "./PrivateHeaderComponent";
import PrivateLeftMenuComponent from "./PrivateLeftMenuComponent";
import PrivateFooterComponent from "./PrivateFooterComponent";

const PrivateLayoutComponent = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <PrivateHeaderComponent />

      <div style={{ display: "flex", flex: 1 }}>
        <PrivateLeftMenuComponent />

        <div style={{ flex: 1, padding: "1rem" }}>
          <Outlet />
        </div>
      </div>

      <PrivateFooterComponent />
    </div>
  );
};

export default PrivateLayoutComponent;