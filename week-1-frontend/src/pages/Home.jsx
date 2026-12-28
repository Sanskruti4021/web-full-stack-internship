
import FeedbackForm from "../components/FeedbackForm";

function Home() {
  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <p className="text-blue-600 font-semibold mb-3">
          WEB FULL STACK DEVELOPMENT INTERNSHIP
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
          Welcome to My Development Journey!
        </h1>

        <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-8">
          I'm learning to build modern web applications using React,
          Tailwind CSS and other full stack technologies.
        </p>

        <a
          href="/projects"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Explore My Projects
        </a>
      </section>

      {/* About Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-5">
            About This Project
          </h2>

          <p className="text-slate-600 leading-relaxed">
            This application is part of my 30-day Web Full Stack
            Development virtual internship. It demonstrates my
            learning of reusable React components, responsive
            interfaces, state management, API integration and
            multi-page navigation.
          </p>
        </div>
      </section>

      {/* Feedback Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <FeedbackForm />
      </section>
    </div>
  );
}

export default Home;
