import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";

type layoutProps = {
  children: ReactNode;
};

const layout = ({ children }: layoutProps) => {
  return (
    <div>
      <nav className="flex flex-row gap-8 bg-black/50 justify-end py-5 px-10 text-lg font-bold">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "text-white" : "text-black")}
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "text-white" : "text-black")}
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) => (isActive ? "text-white" : "text-black")}
        >
          Contact
        </NavLink>
      </nav>
      <main>{children}</main>
    </div>
  );
};

export default layout;
