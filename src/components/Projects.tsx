import React from 'react';
import { ExternalLink, Github, GraduationCap, Activity, MessageSquare } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Student Performance Prediction",
      description: "Developed comprehensive machine learning models to predict student academic performance using socioeconomic and academic data. Implemented multiple algorithms including Random Forest, SVM, and Neural Networks to identify at-risk students early.",
      techStack: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
      icon: <GraduationCap className="w-8 h-8" />,
      metrics: "89% accuracy achieved",
      color: "from-blue-500 to-blue-600",
      features: [
        "Multi-algorithm comparison",
        "Feature importance analysis", 
        "Academic counseling recommendations",
        "Cross-validation testing"
      ]
    },
    {
      title: "COVID-19 Data Dashboard",
      description: "Created an interactive Tableau dashboard analyzing COVID-19 infection trends, recovery rates, and vaccination progress across Indian states. The dashboard provided real-time insights and gained recognition at the college data science expo.",
      techStack: ["Tableau", "Excel", "Python", "Web Scraping"],
      icon: <Activity className="w-8 h-8" />,
      metrics: "Featured in college expo",
      color: "from-teal-500 to-teal-600",
      features: [
        "Real-time data updates",
        "State-wise trend analysis",
        "Interactive filtering",
        "Mobile-responsive design"
      ]
    },
    {
      title: "Sentiment Analysis of Movie Reviews",
      description: "Built an NLP-based sentiment classification system using the IMDb movie reviews dataset. Implemented text preprocessing, feature extraction, and multiple classification algorithms. Deployed as a Flask web application for real-time sentiment analysis.",
      techStack: ["Python", "NLTK", "TextBlob", "Flask", "Scikit-learn"],
      icon: <MessageSquare className="w-8 h-8" />,
      metrics: "Real-time classification app",
      color: "from-purple-500 to-purple-600",
      features: [
        "Text preprocessing pipeline",
        "Multiple ML algorithms",
        "Flask web application",
        "Real-time predictions"
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto rounded-full"></div>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            Academic and personal projects showcasing data science and machine learning skills
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Content */}
                <div className="p-8 lg:p-12 space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className={`bg-gradient-to-r ${project.color} p-3 rounded-lg text-white`}>
                      {project.icon}
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-gray-600 text-lg leading-relaxed">
                    {project.description}
                  </p>

                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Key Results:</h4>
                    <p className={`text-lg font-bold bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}>
                      {project.metrics}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Tech Stack:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-700 border border-gray-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200">
                      <Github className="w-5 h-5" />
                      View Code
                    </button>
                    <button className="flex items-center gap-2 border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-6 py-3 rounded-lg font-semibold transition-colors duration-200">
                      <ExternalLink className="w-5 h-5" />
                      Live Demo
                    </button>
                  </div>
                </div>

                {/* Features */}
                <div className="bg-white p-8 lg:p-12">
                  <h4 className="text-xl font-bold text-gray-900 mb-6">Key Features:</h4>
                  <ul className="space-y-4">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.color} mt-2 flex-shrink-0`}></div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;