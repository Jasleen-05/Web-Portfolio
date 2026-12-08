import React from 'react';

const internships = [
  {
    role: 'LLM Post-Training Intern',
    organization: 'Ethara AI',
    period: 'Jan 2026 - May 2026',
    description:
      'Contributed to post-training and evaluation of Large Language Models, focusing on response quality, alignment, and factual accuracy. Analyzed model outputs, identified reasoning gaps, and supported AI data evaluation workflows to improve model performance.',
    skills: ['LLMs', 'Post-Training', 'Model Evaluation', 'AI Data Evaluation'],
  },
  {
    role: 'Vocational Training - Basic Telecom',
    organization: 'Bharat Sanchar Nigam Limited (BSNL), Raipur',
    period: 'Jun 2025 - Aug 2025 | 6 weeks',
    description:
      'Completed six weeks of Basic Telecom training covering Optical Communication Networks, National Internet System, FTTH, Mobile BTS and RFT, MNG PAN, CPAN Networks and EMS, Transmission Systems, and Lease Circuits Line Media.',
    skills: ['Basic Telecom', 'Optical Communication', 'FTTH', 'BTS and RFT', 'Transmission Systems'],
  },
];

const Internships = () => {
  return (
    <section id="internships" className="py-16 bg-gray-100 dark:bg-gray-800">
      <div className="container mx-auto px-6 md:px-16">
        <h3 className="text-3xl font-bold text-purple-600 mb-10 text-center">Internships</h3>

        <div className="flex flex-wrap justify-center gap-8">
          {internships.map((internship) => (
            <article key={internship.organization} className="project-bubble">
              <div>
                <h4 className="project-title">{internship.role}</h4>
                <p className="font-semibold mt-2 text-gray-800 dark:text-gray-100">
                  {internship.organization}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                  {internship.period}
                </p>
                <p className="project-description mt-4">{internship.description}</p>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {internship.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm bg-purple-100 text-purple-700 px-2 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Internships;
