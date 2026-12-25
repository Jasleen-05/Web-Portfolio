import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-16 px-6 md:px-16">
      <h3 className="text-3xl font-bold text-purple-600 mb-10 text-center">About Me</h3>

      <div className="rounded-2xl bg-white/10 dark:bg-white/10 backdrop-blur-md border border-white/20 shadow-xl transition-all duration-300 hover:scale-[1.02] p-8 max-w-4xl mx-auto text-left">
        <p className="text-lg leading-relaxed text-gray-800 dark:text-white">
          I’m <span className="font-semibold text-purple-600">Jasleen Kaur Matharoo</span>, a 2026 Computer Science and Engineering graduate from Amity University Chhattisgarh. I have hands-on experience in <span className="font-medium text-purple-500">LLM post-training and evaluation</span> from my internship at Ethara AI, where I analyzed model responses to support better reasoning, alignment, and factual accuracy.
        </p>

        <p className="text-lg leading-relaxed mt-4 text-gray-800 dark:text-white">
          I enjoy turning AI ideas into useful software, from a real-time voice RAG assistant and a document intelligence platform to a fine-tuned offline chatbot. My toolkit includes <span className="font-medium">Python, PyTorch, Hugging Face, NLP, RAG, and full-stack development</span>, and I also build Android applications.
        </p>

        <p className="text-lg leading-relaxed mt-4 text-gray-800 dark:text-white">
          My work has been recognized with a <span className="font-semibold">Top 100 Teams</span> finish at Adobe India Hackathon 2025, third prize at Kalinga University Hackathon 2025, and a win at my university’s SIH 2024 internal hackathon.
        </p>

        <div className="text-center mt-8">
          <a
            href="/Jasleen Kaur Matharoo Resume New.pdf"
            download="Jasleen Kaur Matharoo Resume.pdf"
            className="inline-block bg-purple-600 text-white px-6 py-2 rounded-full shadow-md hover:bg-purple-700 transition"
          >
            📄 Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
