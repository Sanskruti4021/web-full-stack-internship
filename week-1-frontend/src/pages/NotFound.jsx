function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-6xl font-bold text-blue-600 mb-4">
        404
      </h1>

      <h2 className="text-2xl font-bold text-slate-900 mb-3">
        Page Not Found
      </h2>

      <p className="text-slate-600">
        Sorry, the page you are looking for does not exist.
      </p>
    </div>
  );
}

export default NotFound;