import FeedbackForm from "../components/FeedbackForm";

function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">
          Welcome to My First React Project!
        </h1>

        <p className="text-slate-600 text-lg">
          This is my first step towards becoming a Full Stack Developer.
        </p>
      </div>

      <FeedbackForm />
    </div>
  );
}

export default Home;