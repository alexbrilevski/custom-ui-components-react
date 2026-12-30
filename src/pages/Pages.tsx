import { Navigate, Route, Routes } from "react-router-dom";
import Page1 from "./Page1";
import Page2 from "./Page2";
import Page3 from "./Page3";
import Error404 from "./Error404";

export const PATH = {
  PAGE_1: "page1",
  PAGE_2: "page2",
  PAGE_3: "page3",
};

function Pages() {
  return (
    <Routes>
      <Route path={'/'} element={<Navigate to={PATH.PAGE_1} />} />
      <Route path={PATH.PAGE_1} element={<Page1 />} />
      <Route path={PATH.PAGE_2} element={<Page2 />} />
      <Route path={PATH.PAGE_3} element={<Page3 />} />
      <Route path={"/*"} element={<Error404 />} />
    </Routes>
  );
}

export default Pages;
