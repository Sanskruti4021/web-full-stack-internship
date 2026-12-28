import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-slate-900 text-white px-6 py-5">
      <nav className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">

        <h1 className="text-2xl font-bold">
          My Web Internship
        </h1>

        <div className="flex gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-blue-400">
            Home
          </Link>

          <Link to="/projects" className="hover:text-blue-400">
            Projects
          </Link>

          <Link to="/users" className="hover:text-blue-400">
            Users
          </Link>
        </div>

      </nav>
    </header>
  );
}

export default Header;