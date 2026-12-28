
import Card from "../components/Card";

function Projects() {
  const projects = [
    {
      title: "Frontend Development",
      description:
        "Building responsive user interfaces using React, reusable components and Tailwind CSS.",
      technologies: ["React", "Tailwind CSS", "JavaScript"],
    },
    {
      title: "Backend Development",
      description:
        "Learning to build REST APIs and server-side applications using Node.js and Express.",
      technologies: ["Node.js", "Express.js", "REST API"],
    },
    {
      title: "Database Management",
      description:
        "Understanding how to store, organize and retrieve application data using databases.",
      technologies: ["MongoDB", "PostgreSQL", "Mongoose"],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <p className="text-blue-600 font-semibold mb-3">
          MY LEARNING JOURNEY
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          My Development Projects
        </h1>

        <p className="text-slate-600 max-w-2xl mx-auto">
          Explore the technologies and concepts I'm learning
          throughout my Full Stack Development internship.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md border border-slate-200 hover:shadow-xl transition duration-300"
          >
            <Card
              title={project.title}
              description={project.description}
            />

            <div className="flex flex-wrap gap-2 mt-5">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="bg-blue-50 text-blue-700 text-xs font-medium px-3 py-2 rounded-full"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
