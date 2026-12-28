
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 px-6 py-10 mt-auto">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-bold text-white mb-3">
              My Web Internship
            </h2>

            <p className="text-sm leading-relaxed text-slate-400">
              A learning project developed as part of a
              30-day Web Full Stack Development virtual internship.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Quick Links
            </h3>

            <div className="flex flex-col gap-2 text-sm">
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
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-5 text-center">
          <p className="text-sm text-slate-400">
            © 2026 My Web Development Internship. All rights reserved.
          </p>

          <p className="text-xs text-slate-500 mt-2">
            Built with React and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
