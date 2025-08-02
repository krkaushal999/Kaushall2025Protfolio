import React from 'react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Programming",
      skills: [
        { name: "Python", level: 92 },
        { name: "R", level: 85 },
        { name: "SQL", level: 88 },
        { name: "Git", level: 80 }
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Data Analysis & Visualization",
      skills: [
        { name: "Pandas", level: 90 },
        { name: "NumPy", level: 88 },
        { name: "Matplotlib", level: 85 },
        { name: "Seaborn", level: 82 }
      ],
      color: "from-teal-500 to-teal-600"
    },
    {
      title: "Visualization Tools",
      skills: [
        { name: "Tableau", level: 85 },
        { name: "Power BI", level: 80 },
        { name: "Excel", level: 88 },
        { name: "Plotly", level: 75 }
      ],
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Machine Learning",
      skills: [
        { name: "Scikit-learn", level: 88 },
        { name: "Classification", level: 85 },
        { name: "Regression", level: 90 },
        { name: "Clustering", level: 82 }
      ],
      color: "from-orange-500 to-orange-600"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto rounded-full"></div>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            Building expertise in data science and machine learning technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                {category.title}
              </h3>
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-medium text-gray-700">
                        {skill.name}
                      </span>
                      <span className="text-sm font-semibold text-gray-500">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`bg-gradient-to-r ${category.color} h-3 rounded-full transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;