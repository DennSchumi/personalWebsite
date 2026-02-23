import { Github, Linkedin, Mail, ExternalLink, ChevronDown } from 'lucide-react';
import { Link } from "react-router-dom";
import mdtApeImg from "..\assets\mdtApe.png";
import partyImg from "src\assets\party.jpg";
import minecraft from "src\assets\minecraft.webp";



function App() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
          <div className="absolute w-2 h-2 bg-blue-400/20 rounded-full" style={{top: '10%', left: '20%', animation: 'twinkle 3s infinite'}}></div>
          <div className="absolute w-1 h-1 bg-cyan-400/30 rounded-full" style={{top: '30%', left: '80%', animation: 'twinkle 4s infinite 1s'}}></div>
          <div className="absolute w-2 h-2 bg-blue-300/20 rounded-full" style={{top: '60%', left: '15%', animation: 'twinkle 5s infinite 2s'}}></div>
          <div className="absolute w-1 h-1 bg-cyan-300/30 rounded-full" style={{top: '80%', left: '70%', animation: 'twinkle 3s infinite 1.5s'}}></div>
          <div className="absolute w-1 h-1 bg-blue-400/25 rounded-full" style={{top: '25%', left: '50%', animation: 'twinkle 4s infinite 0.5s'}}></div>
        </div>
      </div>

      <section className="relative min-h-screen flex flex-col items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
            Full-Stack Developer
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-8 leading-relaxed">
            Crafting exceptional web and mobile experiences with modern technologies
          </p>
          <div className="flex gap-6 justify-center mb-12">
            <a href="https://github.com/DennSchumi" target="_blank" rel="noopener noreferrer"
               className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-all duration-300 hover:scale-110">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/dennis-schumacher-8346bb1b4/" target="_blank" rel="noopener noreferrer"
               className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-all duration-300 hover:scale-110">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:mail@schumacherdennis.de"
               className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-all duration-300 hover:scale-110">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
        <button
          onClick={() => scrollToSection('featured')}
          className="absolute bottom-8 animate-bounce"
          aria-label="Scroll to featured project">
          <ChevronDown className="w-8 h-8 text-gray-400" />
        </button>
      </section>

      <section id="featured" className="py-24 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">Featured Project</h2>
          <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl hover:shadow-blue-500/10 transition-all duration-300">
            <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
              <div className="flex flex-col justify-center">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Season Planner</h3>
                <p className="text-gray-400 mb-6 leading-relaxed text-lg">
                  As part of my bachelor’s thesis, I am designing and implementing a web-based platform for personnel planning in paragliding schools. 
                  The system enables multiple flight schools and freelance instructors to plan, share, and manage their schedules together in one place.
                  This approach aims to reduce organizational effort, avoid scheduling conflicts, and make the coordination between schools and staff more transparent and efficient.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-sm">Flutter</span>
                  <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-sm">Appwrite</span>
                </div>
                <a href="https://example.com" target="_blank" rel="noopener noreferrer"
                   className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors">
                  View Project <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <div className="bg-gray-700 rounded-xl h-64 md:h-auto flex items-center justify-center">
                <img src="src\assets\seasonPlanner.webp"
                     alt="Featured project preview"
                     className="w-full h-full object-cover rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-24 px-6 bg-gray-950 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                <div className="relative">
                  <img
                    src="src\assets\me.jpg"
                    alt="Profile"
                    className="rounded-2xl w-full max-w-md shadow-2xl"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
              <p>
                I'm a passionate full-stack developer specializing in building modern web and mobile applications.
                With expertise in both frontend and backend technologies, I create seamless digital experiences
                that combine elegant design with robust functionality.
              </p>
              <p>
                My approach focuses on writing clean, maintainable code while staying up-to-date with the latest
                industry trends and best practices. I believe in continuous learning and enjoy tackling complex
                technical challenges.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects,
                or sharing knowledge with the developer community.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-24 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">More Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "MdtApe",
                description: "An app specifically designed for IOS to monitor your vital data (like HRV,Pulse) during meditation sessions",
                tech: ["Flutter", "Appwrite", "Swift"],
                image: mdtApeImg,
                link:"https://mdtape.app/"
              },
              {
                title: "Nights Out",
                description: "The App to make Memories during a night out with you friends, even if you dont remember everything the next morning",
                tech: ["React Native"],
                image: partyImg,
                link:""
              },
              {
                title: "One Plugin",
                description: "The only Plugin you will need for your World, based on Vanilla feeling, there to Improve it.",
                tech: ["JAVA"],
                image: minecraft,
                link:""
              }
            ].map((project, index) => (
             <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <div
                key={index}
                className="bg-gray-800 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-blue-500/10 cursor-pointer"
              >
                <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-4 text-sm leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </a>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 bg-gray-950">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Let's Work Together</h2>
          <p className="text-gray-400 mb-12 text-lg">
            I'm always interested in hearing about new projects and opportunities.
          </p>
          <a href="mailto:mail@schumacherdennis.de"
             className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105">
            Get In Touch <Mail className="w-5 h-5" />
          </a>
        </div>
      </section>

      <footer className="py-12 px-6 bg-gray-900 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-3">Contact</h3>
              <p className="text-gray-400 text-sm">
                Dennis Schumacher<br />
                Lommerbruch 7<br />
                51570 Windeck, Germany<br />
                Email: mail@schumacherdennis.de
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Legal</h3>
              <ul className="text-gray-400 text-sm space-y-2">
                <li>
                  <Link
                    to="/impressum"
                    className="hover:text-gray-300 transition-colors"
                  >
                    Impressum
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Follow Me</h3>
              <div className="flex gap-4">
                <a href="https://github.com/DennSchumi" target="_blank" rel="noopener noreferrer"
                   className="text-gray-400 hover:text-gray-300 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/dennis-schumacher-8346bb1b4/" target="_blank" rel="noopener noreferrer"
                   className="text-gray-400 hover:text-gray-300 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Dennis Schumacher. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
