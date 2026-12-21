import { Outlet } from "react-router-dom";
import Header from "./Header";
import Contact from "./Contact";
export default function Layout() {
  return (
    <>
    
      <Header />
      <Outlet />
      <Contact />
    </>
  );
}
