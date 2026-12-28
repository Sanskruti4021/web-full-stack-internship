function UserCard({ user }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
      <h3 className="text-lg font-bold text-slate-800 mb-2">
        {user.name}
      </h3>

      <p className="text-slate-600 text-sm mb-1">
        Username: {user.username}
      </p>

      <p className="text-slate-600 text-sm mb-1">
        Email: {user.email}
      </p>

      <p className="text-slate-600 text-sm">
        City: {user.address.city}
      </p>
    </div>
  );
}

export default UserCard;