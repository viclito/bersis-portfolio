import React from "react";
import { motion } from "framer-motion";

const About = () => {
  const education = {
    degree: "B.E. Mechanical Engineering",
    year: "Final Year",
    institution: "University College of Engineering , Nagercoil",
  };

  const technicalSkills = [
    "CAD Tools",
    "MATLAB",
    "Python",
    "CREO",
    "Machine Learning Basics",
  ];

  const softSkills = [
    "Teamwork",
    "Problem-solving",
    "Communication",
    "Leadership",
    "Adaptability",
  ];

  return (
    <section id="about" className="py-20 bg-white/95 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-12">
            About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Education & Background */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Education
              </h3>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl shadow-lg border border-purple-100 hover:shadow-xl transition-all">
                <h4 className="text-xl font-bold text-primary mb-2">
                  {education.degree}
                </h4>
                <p className="text-gray-700 mb-2 font-medium">
                  {education.year}
                </p>
                <p className="text-gray-600">{education.institution}</p>
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4">
                Passion & Interests
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Passionate about mechanical design, research, and emerging
                technologies like Machine Learning applications in mechanical
                systems. Always eager to learn and apply new technologies to
                solve real-world engineering challenges.
              </p>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Technical Skills
              </h3>
              <div className="flex flex-wrap gap-3 mb-8">
                {technicalSkills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-gradient-to-r from-primary to-secondary text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transition-all"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Soft Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {softSkills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-gradient-to-r from-secondary to-pink-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transition-all"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
