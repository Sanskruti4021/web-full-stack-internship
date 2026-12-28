
import { NavLink } from "react-router-dom";

function Header() {
  const getLinkClass = ({ isActive }) =>
    `transition duration-200 ${
      isActive
        ? "text-blue-400 font-bold"
        : "text-white hover:text-blue-400"
    }`;

  return (
    <header className="bg-slate-900 text-white px-6 py-5">
      <nav className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-2xl font-bold">
          My Web Internship
        </h1>

        <div className="flex gap-6 text-sm font-medium">
          <NavLink to="/" end className={getLinkClass}>
            Home
          </NavLink>

          <NavLink to="/projects" className={getLinkClass}>
            Projects
          </NavLink>

          <NavLink to="/users" className={getLinkClass}>
            Users
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Header;
