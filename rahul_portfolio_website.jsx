export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <img
              src="/mnt/data/rahul M.jpeg"
              alt="Rahul Kumar"
              className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-2xl"
            />
          </div>
          <h1 className="text-5xl font-bold mb-4">Rahul Kumar</h1>
          <p className="text-xl md:text-2xl font-medium mb-6">
            M.Tech Computer Science Student | AI & Data Science Enthusiast | ML Engineer | Full Stack Developer
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base">
            <a
              href="mailto:rahul2052k@gmail.com"
              className="bg-white text-blue-700 px-4 py-2 rounded-xl shadow hover:scale-105 transition"
            >
              📧 Email Me
            </a>
            <a
              href="https://github.com/rahulyadavbeaprogrammer"
              target="_blank"
              className="bg-black text-white px-4 py-2 rounded-xl shadow hover:scale-105 transition"
            >
              💻 GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/rahul-kumar-569299208"
              target="_blank"
              className="bg-blue-900 text-white px-4 py-2 rounded-xl shadow hover:scale-105 transition"
            >
              🔗 LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="max-w-5xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="text-lg leading-8 text-gray-700">
          I am currently pursuing M.Tech in Computer Science and Engineering at Tezpur University with strong interests in Artificial Intelligence, Machine Learning, Data Science, Natural Language Processing, and Full Stack Development.
          I enjoy solving real-world problems using intelligent systems, scalable applications, and data-driven approaches.
        </p>
      </section>

      {/* Skills */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Technical Skills</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl shadow bg-gray-50">
              <h3 className="text-xl font-semibold mb-4">💻 Programming</h3>
              <p>Python, Java, C++, SQL, JavaScript</p>
            </div>

            <div className="p-6 rounded-2xl shadow bg-gray-50">
              <h3 className="text-xl font-semibold mb-4">🤖 AI / ML</h3>
              <p>Machine Learning, Deep Learning, NLP, TensorFlow, Scikit-learn, Data Analytics</p>
            </div>

            <div className="p-6 rounded-2xl shadow bg-gray-50">
              <h3 className="text-xl font-semibold mb-4">🌐 Web Development</h3>
              <p>React.js, Node.js, Express.js, MongoDB, REST APIs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-5xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-8">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white shadow-lg rounded-2xl p-6">
            <h3 className="text-2xl font-semibold mb-3">AI Chatbot using NLP</h3>
            <p className="text-gray-700">
              Developed an AI-powered chatbot using Natural Language Processing techniques for conversational interaction and intelligent response generation.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6">
            <h3 className="text-2xl font-semibold mb-3">Cardiovascular Disease Prediction</h3>
            <p className="text-gray-700">
              Built a Machine Learning-based healthcare prediction system using Logistic Regression, Random Forest, and SVM algorithms.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6">
            <h3 className="text-2xl font-semibold mb-3">MERN E-Commerce Platform</h3>
            <p className="text-gray-700">
              Developed a Full Stack e-commerce platform using React.js, Node.js, Express.js, and MongoDB with authentication and product management.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6">
            <h3 className="text-2xl font-semibold mb-3">Meaning Representation of Textual Information</h3>
            <p className="text-gray-700">
              Research project focused on semantic representation techniques using deep learning architectures including BERT, LSTM, and T5 models.
            </p>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Internship Experience</h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white shadow-xl rounded-2xl p-6">
              <h3 className="text-2xl font-semibold mb-3">NIELIT Chandigarh</h3>
              <p className="font-medium text-blue-700 mb-2">Machine Learning with Python Internship</p>
              <p className="text-gray-700 mb-3">
                Successfully completed a 2-week internship focused on Machine Learning, Data Science, Predictive Analysis, and Python programming.
              </p>
              <ul className="list-disc ml-5 text-gray-700 space-y-2">
                <li>Worked with NumPy, Pandas, Matplotlib, and Tkinter.</li>
                <li>Learned predictive analysis and Machine Learning workflows.</li>
                <li>Improved problem-solving and analytical skills.</li>
              </ul>
            </div>

            <div className="bg-white shadow-xl rounded-2xl p-6">
              <h3 className="text-2xl font-semibold mb-3">NIELIT Gorakhpur</h3>
              <p className="font-medium text-blue-700 mb-2">Python Programming & Data Science Internship</p>
              <p className="text-gray-700 mb-3">
                Completed a 4-week internship in Python Programming and Data Science with practical exposure to AI and data analytics.
              </p>
              <ul className="list-disc ml-5 text-gray-700 space-y-2">
                <li>Worked on Data Exploration and Visualization.</li>
                <li>Used Pandas, NumPy, and Matplotlib for analytics tasks.</li>
                <li>Studied Machine Learning algorithms and predictive systems.</li>
              </ul>
            </div>
          </div>

          <h2 className="text-3xl font-bold mb-8">Education</h2>

          <div className="space-y-6">
            <div className="p-6 shadow rounded-2xl bg-gray-50">
              <h3 className="text-xl font-semibold">Tezpur University</h3>
              <p>M.Tech in Computer Science and Engineering</p>
              <p>CGPA: 7.52 | 2024 - 2026</p>
            </div>

            <div className="p-6 shadow rounded-2xl bg-gray-50">
              <h3 className="text-xl font-semibold">Mahatma Gandhi Central University</h3>
              <p>B.Tech in Computer Science and Engineering</p>
              <p>CGPA: 8.24 | 2020 - 2024</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-gradient-to-r from-indigo-700 to-blue-600 text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Contact Me</h2>
        <p className="text-lg mb-2">📧 rahul2052k@gmail.com</p>
        <p className="text-lg mb-6">📱 +91-6202335729</p>

        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="https://github.com/rahulyadavbeaprogrammer"
            target="_blank"
            className="bg-black text-white px-5 py-2 rounded-xl shadow hover:scale-105 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/rahul-kumar-569299208"
            target="_blank"
            className="bg-white text-blue-700 px-5 py-2 rounded-xl shadow hover:scale-105 transition"
          >
            LinkedIn
          </a>
        </div>
      </section>
    </div>
  );
}
