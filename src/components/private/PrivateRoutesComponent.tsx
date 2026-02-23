import { Routes, Route } from "react-router-dom";
import PrivateLayoutComponent from "./PrivateLayoutComponent";
import PrivateDashboardComponent from "./dashboard/PrivateDashboardComponent";

const PrivateRoutesComponent = () => {
  return (
    <Routes>
        <Route element={<PrivateLayoutComponent></PrivateLayoutComponent>}>
            <Route path="" element={<PrivateDashboardComponent></PrivateDashboardComponent>}></Route>
        </Route>
    </Routes>
  );
};

export default PrivateRoutesComponent;