const About = () => {
  const skills = [
    "UI/UX Design",
    "Web Design",
    "Brand Identity",
    "Prototyping",
    "React",
    "Tailwind CSS",
    "Figma",
    "Adobe Creative Suite",
    "JavaScript",
    "HTML/CSS"
  ]

  const experience = [
    {
      title: "Senior Designer",
      company: "Peruse Technology",
      period: "2022 - Present",
      description: "Leading design initiatives for web applications and digital products, focusing on user experience and interface design."
    },
    {
      title: "Product Designer",
      company: "Previous Company",
      period: "2020 - 2022",
      description: "Designed user interfaces for mobile and web applications, conducted user research, and created design systems."
    },
    {
      title: "Junior Designer",
      company: "Design Studio",
      period: "2018 - 2020",
      description: "Worked on various branding and web design projects, learned design fundamentals and client communication."
    }
  ]

  return (
    <div className="min-h-screen py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-6 overflow-hidden">
            <img
              src="/images/profile.jpg"
              alt="Mateus Bolsoni"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/128x128/e5e7eb/6b7280?text=MB"
              }}
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About Me
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            I'm a passionate designer with a love for creating beautiful, functional, and user-centered digital experiences.
          </p>
        </div>

        {/* About Content */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">My Story</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                I discovered my passion for design early in my career when I realized how powerful 
                good design can be in solving real-world problems. What started as curiosity about 
                how things work quickly evolved into a deep appreciation for the intersection of 
                aesthetics and functionality.
              </p>
              <p>
                Over the years, I've had the privilege of working with diverse clients and teams, 
                from startups to established companies, helping them bring their visions to life 
                through thoughtful design solutions.
              </p>
              <p>
                When I'm not designing, you can find me exploring new technologies, reading about 
                design trends, or working on personal projects that challenge me to grow as a designer.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">My Approach</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                I believe great design starts with understanding the problem and the people who 
                will use the solution. My process always begins with research and empathy, ensuring 
                that every design decision is grounded in user needs and business objectives.
              </p>
              <p>
                I'm passionate about creating designs that are not just visually appealing, but 
                also accessible, performant, and maintainable. I enjoy collaborating closely with 
                developers to ensure that the final product matches the design vision.
              </p>
              <p>
                Continuous learning is important to me. I stay updated with the latest design trends, 
                tools, and technologies to deliver modern and effective solutions.
              </p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Skills & Tools</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Experience</h2>
          <div className="space-y-8">
            {experience.map((job, index) => (
              <div key={index} className="border-l-4 border-blue-600 pl-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                  <span className="text-blue-600 font-medium">{job.period}</span>
                </div>
                <p className="text-lg text-gray-700 mb-2">{job.company}</p>
                <p className="text-gray-600">{job.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center bg-gray-50 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Let's Create Something Amazing Together
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            I'm always interested in new opportunities and exciting projects. 
            Whether you have a project in mind or just want to say hello, I'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hello@mateusbolsoni.com"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
            >
              Send Me an Email
            </a>
            <a
              href="https://linkedin.com/in/mateusbolsoni"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200 font-medium"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About