
import Header from "./components/Header";
import Card from "./components/Card";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Header />

      <main>
        <h2>Welcome to My First React Project!</h2>
        <p>
          This is my first step towards becoming a
          Full Stack Developer.
        </p>

        <Card
          title="Frontend Development"
          description="Learning React and Tailwind CSS."
        />

        <Card
          title="Backend Development"
          description="Learning Node.js and Express.js."
        />

        <Card
          title="Database Management"
          description="Learning MongoDB and PostgreSQL."
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
