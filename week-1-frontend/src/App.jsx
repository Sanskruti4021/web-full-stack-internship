import { useState, useEffect } from "react";
import Header from "./components/Header";
import Card from "./components/Card";
import Footer from "./components/Footer";
import FeedbackForm from "./components/FeedbackForm";
import UserCard from "./components/UserCard";

function App() {
  const [search, setSearch] = useState("");

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
  async function fetchUsers() {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch users.");
      }

      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  fetchUsers();
}, []);

  const projects = [
    {
      title: "Frontend Development",
      description: "Learning React and Tailwind CSS.",
    },
    {
      title: "Backend Development",
      description: "Learning Node.js and Express.js.",
    },
    {
      title: "Database Management",
      description: "Learning MongoDB and PostgreSQL.",
    },
  ];

  const filteredProjects = projects.filter(
    (project) =>
      project.title.toLowerCase().includes(search.toLowerCase()) ||
      project.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
        <FeedbackForm />

        {/* Users Section */}
<section className="mt-16">
  <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
    Users from API
  </h2>

  {loading ? (
    <p className="text-center text-slate-500">
      Loading users...
    </p>
  ) : error ? (
    <p className="text-center text-red-500">
      {error}
    </p>
  ) : (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  )}
</section>
      

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Welcome to My First React Project!
          </h2>

          <p className="text-slate-600 text-lg">
            This is my first step towards becoming a Full Stack Developer.
          </p>
        </div>

        <div className="max-w-md mx-auto mb-10">
          <input
            type="text"
            placeholder="Search development topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <Card
                key={index}
                title={project.title}
                description={project.description}
              />
            ))
          ) : (
            <p className="col-span-full text-center text-slate-500">
              No projects found. Try another search!
            </p>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
