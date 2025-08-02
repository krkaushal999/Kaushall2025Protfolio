import React from 'react';
import { GraduationCap, Brain, Code } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      icon: <GraduationCap className="w-8 h-8 text-blue-600" />,
      title: "Academic Excellence",
      description: "Pursuing M.Tech in Data Science with focus on advanced analytics"
    },
    {
      icon: <Brain className="w-8 h-8 text-teal-600" />,
      title: "Machine Learning",
      description: "Developing predictive models and intelligent systems"
    },
    {
      icon: <Code className="w-8 h-8 text-purple-600" />,
      title: "Research & Development",
      description: "Exploring cutting-edge techniques in AI and data science"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Bio Content */}
          <div className="space-y-6">
            <div className="prose prose-lg text-gray-600">
              <p className="text-xl leading-relaxed">
                I'm currently pursuing my M.Tech in Data Science, driven by an insatiable curiosity to 
                uncover meaningful patterns in data and solve complex real-world problems. My academic 
                journey has equipped me with strong foundations in statistical analysis, machine learning, 
                and data visualization.
              </p>
              <p className="text-lg leading-relaxed">
                My research interests span across predictive modeling, natural language processing, and 
                computer vision. I'm proficient in Python, R, and various ML frameworks, with hands-on 
                experience in building end-to-end data science solutions. I'm particularly passionate about 
                applying machine learning to healthcare, education, and social impact domains.
              </p>
              <p className="text-lg leading-relaxed">
                My long-term career goal is to become a leading data scientist and researcher, contributing 
                to breakthrough innovations in AI and machine learning. I aspire to work on projects that 
                can make a positive impact on society while pushing the boundaries of what's possible with data.
              </p>
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-6">
            {highlights.map((highlight, index) => (
              <div 
                key={index}
                className="flex items-start space-x-4 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300"
              >
                <div className="flex-shrink-0">
                  {highlight.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {highlight.title}
                  </h3>
                  <p className="text-gray-600">
                    {highlight.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;