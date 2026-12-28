
import { useState, useEffect } from "react";
import UserCard from "../components/UserCard";

function Users() {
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

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <p className="text-blue-600 font-semibold mb-3">
          API INTEGRATION
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Users Directory
        </h1>

        <p className="text-slate-600">
          User information fetched from an external API.
        </p>
      </div>

      {loading ? (
        <p className="text-center text-slate-500 py-10">
          Loading users...
        </p>
      ) : error ? (
        <p className="text-center text-red-500 py-10">
          {error}
        </p>
      ) : (
        <>
          <p className="text-slate-600 mb-6 font-medium">
            Total Users: {users.length}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Users;
