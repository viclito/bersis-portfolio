import React from "react";
import { motion } from "framer-motion";

const Skills = () => {
  const skillCategories = [
    {
      title: "Mechanical Design Tools",
      skills: ["AutoCAD", "CREO"],
      icon: "⚙️",
    },
    {
      title: "Programming",
      skills: ["Python", "MATLAB"],
      icon: "💻",
    },
    {
      title: "Data & AI Tools",
      skills: ["Scikit-learn", "ARIMA/SARIMA"],
      icon: "🤖",
    },
    {
      title: "Other",
      skills: ["MS Office", "Excel"],
      icon: "📊",
    },
  ];

  return (
    <section id="skills" className="py-20 bg-white/95 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-12">
            Skills & Technologies
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="bg-gradient-to-br from-white to-purple-50 rounded-2xl shadow-lg border border-purple-100 p-6 hover:shadow-xl transition-all relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-2xl"></div>
                <div className="text-4xl mb-4 relative z-10">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4 relative z-10">
                  {category.title}
                </h3>
                <ul className="space-y-3 relative z-10">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: categoryIndex * 0.1 + skillIndex * 0.1,
                      }}
                      viewport={{ once: true }}
                      className="text-gray-700 font-medium flex items-center gap-3"
                    >
                      <span className="w-2 h-2 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
