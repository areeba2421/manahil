"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-gray-950 text-white">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-gray-900/80 backdrop-blur-md shadow-md z-50">
        <nav className="container mx-auto flex justify-between items-center p-4">
          {/* Logo */}
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-yellow-400 to-green-400 bg-clip-text text-transparent">
            🐍 PyDev
          </h1>
          <ul className="flex gap-6 text-gray-200 font-medium">
            <li><a href="#home" className="hover:text-green-400">Home</a></li>
            <li><a href="#about" className="hover:text-green-400">About</a></li>
            <li><a href="#skills" className="hover:text-green-400">Skills</a></li>
            <li><a href="#projects" className="hover:text-green-400">Projects</a></li>
            <li><a href="#testimonials" className="hover:text-green-400">Testimonials</a></li>
            <li><a href="#contact" className="hover:text-green-400">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center relative bg-[url('https://source.unsplash.com/1600x900/?python,programming')] bg-cover bg-center"
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src="nic.jpg" 
            alt="Python Developer"
            className="w-40 h-40 rounded-full border-4 border-green-400 mx-auto mb-6 object-cover shadow-lg"
          />
          <h2 className="text-5xl font-extrabold mb-4 text-yellow-400 drop-shadow-lg">
            Hi, I’m Alex — Python Developer
          </h2>
          <motion.p
            className="text-xl text-gray-300 max-w-2xl mx-auto font-mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            $ <span className="text-green-400">print("Hello World, I build AI & Web Apps!")</span>
          </motion.p>
          <a
            href="#projects"
            className="mt-6 inline-block bg-gradient-to-r from-yellow-400 to-green-500 text-black px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform"
          >
            View Python Projects
          </a>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 container mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold mb-6 text-green-400"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          About Me
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.img
            src="https://source.unsplash.com/600x400/?python,coding"
            alt="Python coding"
            className="rounded-xl shadow-2xl hover:scale-105 transition-transform"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
          />
          <p className="text-gray-300 text-lg leading-relaxed">
            I’m a Python developer with expertise in{" "}
            <span className="text-yellow-400 font-semibold">AI, Django, Flask, FastAPI</span>.  
            I build scalable web applications and intelligent machine learning solutions.  
            Python is not just my tool — it’s my superpower 🐍✨
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-12 text-yellow-400">Python Skills</h2>
        <div className="grid md:grid-cols-3 gap-8 container mx-auto">
          {[
            { skill: "Python (Core & OOP)", level: "95%" },
            { skill: "Django / Flask / FastAPI", level: "90%" },
            { skill: "Machine Learning (Scikit, TensorFlow)", level: "88%" },
            { skill: "Data Analysis (Pandas, NumPy)", level: "92%" },
            { skill: "APIs & Automation", level: "85%" },
            { skill: "SQL / MongoDB", level: "80%" },
          ].map((s, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-2xl bg-gray-800 shadow-lg hover:scale-105 transition-transform"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
            >
              <h3 className="text-2xl font-semibold text-green-400 mb-3">{s.skill}</h3>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-yellow-400 to-green-500 h-3 rounded-full"
                  style={{ width: s.level }}
                ></div>
              </div>
              <p className="mt-2 text-gray-400">{s.level}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12 text-green-400">Python Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "AI Chatbot", img: "https://source.unsplash.com/400x300/?ai,chatbot" },
            { title: "E-Commerce with Django", img: "https://source.unsplash.com/400x300/?django,web" },
            { title: "Data Visualization Dashboard", img: "https://source.unsplash.com/400x300/?data,analytics" },
            { title: "Flask Blog API", img: "https://source.unsplash.com/400x300/?flask,api" },
            { title: "Stock Market Predictor", img: "https://source.unsplash.com/400x300/?finance,ai" },
            { title: "Python Automation Scripts", img: "https://source.unsplash.com/400x300/?python,scripts" },
          ].map((proj, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-2xl bg-gray-800 shadow-lg hover:shadow-yellow-400/50 hover:scale-105 transition-transform"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
            >
              <img src={proj.img} alt={proj.title} className="rounded-xl mb-4 w-full h-40 object-cover" />
              <h3 className="text-2xl font-semibold text-yellow-400">{proj.title}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-6 text-yellow-400">Testimonials</h2>
        <div className="grid md:grid-cols-2 gap-8 container mx-auto">
          {[
            { name: "Sophia", img: "https://source.unsplash.com/200x200/?woman,smile", text: "Alex automated our workflows using Python scripts. Saved us 20+ hours weekly!" },
            { name: "Mark", img: "https://source.unsplash.com/200x200/?man,smile", text: "Built a full Django platform for us. Clean, scalable, and fast delivery!" },
          ].map((t, i) => (
            <motion.div
              key={i}
              className="p-8 bg-gray-800 rounded-2xl shadow-lg"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
            >
              <img src={t.img} alt={t.name} className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-yellow-400 object-cover" />
              <p className="italic text-gray-300">“{t.text}”</p>
              <h3 className="mt-4 font-bold text-green-400">— {t.name}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gradient-to-r from-green-600 to-yellow-500 text-center">
        <h2 className="text-4xl font-bold mb-6">Contact Me</h2>
        <p className="mb-8 text-black">Let’s build smart Python solutions together 🐍</p>
        <motion.form
          className="max-w-lg mx-auto bg-black/40 backdrop-blur-lg p-8 rounded-2xl shadow-lg space-y-4"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-yellow-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-yellow-400"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-yellow-400"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-yellow-400 to-green-500 py-3 rounded-lg font-semibold hover:scale-105 transition-transform text-black"
          >
            Send Message
          </button>
        </motion.form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 text-center p-4">
        © {new Date().getFullYear()} Alex | Python Developer Portfolio
      </footer>
    </div>
  );
}
