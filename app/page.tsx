import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="bg-black/20 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">TS</h1>
          <ul className="flex gap-8">
            <li><a href="#home" className="hover:text-blue-400 transition-colors duration-300">Home</a></li>
            <li><a href="#about" className="hover:text-blue-400 transition-colors duration-300">About</a></li>
            <li><a href="#skills" className="hover:text-blue-400 transition-colors duration-300">Skills</a></li>
            <li><a href="#projects" className="hover:text-blue-400 transition-colors duration-300">Projects</a></li>
            <li><a href="#contact" className="hover:text-blue-400 transition-colors duration-300">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="max-w-7xl mx-auto px-4 py-32 text-center">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-12">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-30"></div>
            <Image
              src="/profile.jpg"
              alt="Adarsh Jha"
              width={200}
              height={200}
              className="relative rounded-full border-4 border-white/20 shadow-2xl"
            />
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Hi, I&apos;m Adarsh Jha 👋
            </h1>
            <p className="text-2xl text-gray-300 mb-8">Aspiring Software Developer | DSA Learner</p>
            <div className="flex gap-4 justify-center md:justify-start">
              <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
                View My Work
              </button>
              <button className="border-2 border-blue-400 hover:bg-blue-400 hover:text-black px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                Contact Me
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white/5 backdrop-blur-sm py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-8 text-center">About Me</h2>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              I am a passionate developer with knowledge in Python, C, HTML, CSS, and SQL.
              Currently learning Data Structures and Backend Development. I love solving complex
              problems and building efficient solutions.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                <h3 className="text-xl font-semibold mb-2">Problem Solver</h3>
                <p className="text-gray-400">Love tackling challenging algorithms and data structures</p>
              </div>
              <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                <h3 className="text-xl font-semibold mb-2">Continuous Learner</h3>
                <p className="text-gray-400">Always exploring new technologies and frameworks</p>
              </div>
              <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                <h3 className="text-xl font-semibold mb-2">Team Player</h3>
                <p className="text-gray-400">Enjoy collaborating and sharing knowledge</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold mb-12 text-center">Skills</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Python", icon: "🐍", level: "Advanced" },
            { name: "C Programming", icon: "⚙️", level: "Intermediate" },
            { name: "HTML & CSS", icon: "🎨", level: "Advanced" },
            { name: "SQL", icon: "🗄️", level: "Intermediate" },
            { name: "JavaScript", icon: "⚡", level: "Learning" },
            { name: "Data Structures", icon: "📊", level: "Active Learning" }
          ].map((skill) => (
            <div key={skill.name} className="bg-gradient-to-br from-white/10 to-white/5 p-6 rounded-xl hover:from-white/20 hover:to-white/10 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm border border-white/10">
              <div className="text-4xl mb-3">{skill.icon}</div>
              <p className="text-xl font-semibold mb-1">{skill.name}</p>
              <p className="text-sm text-gray-400">{skill.level}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-white/5 backdrop-blur-sm py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-900/50 to-purple-900/50 p-8 rounded-xl hover:from-blue-800/50 hover:to-purple-800/50 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm border border-white/10">
              <h3 className="text-2xl font-bold mb-3">DSA Learning Journey</h3>
              <p className="text-gray-300 mb-4">Tracking progress and solving problems daily. Building strong foundations in algorithms and data structures.</p>
              <div className="flex gap-2 mb-4">
                <span className="bg-blue-600 px-3 py-1 rounded-full text-sm">C++</span>
                <span className="bg-purple-600 px-3 py-1 rounded-full text-sm">Algorithms</span>
              </div>
              <a href="#" className="text-blue-400 hover:text-blue-300 font-semibold transition-colors">Learn more →</a>
            </div>

            <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 p-8 rounded-xl hover:from-purple-800/50 hover:to-pink-800/50 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm border border-white/10">
              <h3 className="text-2xl font-bold mb-3">AI Ticket Routing System</h3>
              <p className="text-gray-300 mb-4">Project based on machine learning for ticket classification. Automating support ticket routing for better efficiency.</p>
              <div className="flex gap-2 mb-4">
                <span className="bg-purple-600 px-3 py-1 rounded-full text-sm">ML</span>
                <span className="bg-pink-600 px-3 py-1 rounded-full text-sm">Python</span>
              </div>
              <a href="#" className="text-blue-400 hover:text-blue-300 font-semibold transition-colors">Learn more →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold mb-12 text-center">Contact</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/10 p-8 rounded-xl backdrop-blur-sm border border-white/10">
            <h3 className="text-xl font-bold mb-4">Get In Touch</h3>
            <div className="space-y-4">
              <p className="text-gray-300 flex items-center">
                <span className="text-2xl mr-3">📧</span>
                adarshjha2506@gmail.com
              </p>
              <p className="text-gray-300 flex items-center">
                <span className="text-2xl mr-3">💼</span>
                www.linkedin.com/in/adarsh-jha
              </p>
              <p className="text-gray-300 flex items-center">
                <span className="text-2xl mr-3">💻</span>
                https://github.com/adarshjha2506
              </p>
            </div>
          </div>
          <form className="bg-white/10 p-8 rounded-xl backdrop-blur-sm border border-white/10 space-y-4">
            <input 
              type="text" 
              placeholder="Your Name" 
              className="w-full bg-white/10 border border-white/20 px-4 py-3 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
            />
            <input 
              type="email" 
              placeholder="Your Email" 
              className="w-full bg-white/10 border border-white/20 px-4 py-3 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
            />
            <textarea 
              placeholder="Your Message" 
              rows={4} 
              className="w-full bg-white/10 border border-white/20 px-4 py-3 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            ></textarea>
            <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/20 backdrop-blur-md text-center py-8 mt-20 border-t border-white/10">
        <p className="text-gray-400">&copy; 2024 Adarsh Jha. All rights reserved.</p>
      </footer>
    </main>
  );
}