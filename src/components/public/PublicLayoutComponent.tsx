import PublicHeaderComponent from "./PublicHeaderComponent";
import PublicLeftMenuComponent from "./PublicLeftMenuComponent";
import {Outlet} from "react-router-dom"
const PublicLayoutComponent = () => {
  return (
    <>
      <PublicHeaderComponent />
      <div style={{ display: "flex" }}>
        <PublicLeftMenuComponent />
          <Outlet />
      </div>
      <PublicHeaderComponent />
    </>
  );
};

export default PublicLayoutComponent