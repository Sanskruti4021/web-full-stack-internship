import Card from "../components/Card";

function Projects() {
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

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900 text-center mb-10">
        My Learning Projects
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <Card
            key={index}
            title={project.title}
            description={project.description}
          />
        ))}
      </div>
    </div>
  );
}

export default Projects;