import { useParams, Link, Navigate } from 'react-router-dom'
import { getProjectBySlug } from '../data/projects'

const ProjectDetail = () => {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  if (!project) {
    return <Navigate to="/projects" replace />
  }

  return (
    <div className="min-h-screen py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/projects"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8 transition-colors duration-200"
        >
          <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Projects
        </Link>

        {/* Project Header */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
              {project.category}
            </span>
            <span className="text-gray-500">{project.year}</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {project.title}
          </h1>
          
          <p className="text-lg text-gray-600 mb-8">
            {project.description}
          </p>

          {/* Project Links */}
          <div className="flex flex-wrap gap-4 mb-8">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 inline-flex items-center"
              >
                View Live Site
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 inline-flex items-center"
              >
                View Code
                <svg className="ml-2 w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            )}
          </div>

          {/* Technologies */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Technologies Used</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mb-12">
          <img
            src={project.image}
            alt={project.title}
            className="w-full rounded-lg shadow-lg"
            onError={(e) => {
              e.target.src = `https://via.placeholder.com/800x500/e5e7eb/6b7280?text=${encodeURIComponent(project.title)}`
            }}
          />
        </div>

        {/* Project Details */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-1">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Challenge</h3>
            <p className="text-gray-600">
              {project.details.challenge}
            </p>
          </div>
          
          <div className="md:col-span-1">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Solution</h3>
            <p className="text-gray-600">
              {project.details.solution}
            </p>
          </div>
          
          <div className="md:col-span-1">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Outcome</h3>
            <p className="text-gray-600">
              {project.details.outcome}
            </p>
          </div>
        </div>

        {/* Project Gallery */}
        {project.details.gallery && project.details.gallery.length > 0 && (
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Project Gallery</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {project.details.gallery.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${project.title} - Image ${index + 1}`}
                  className="w-full rounded-lg shadow-md"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/600x400/e5e7eb/6b7280?text=Gallery+Image+${index + 1}`
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Next Project CTA */}
        <div className="text-center pt-12 border-t border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Like what you see?
          </h3>
          <p className="text-gray-600 mb-6">
            Check out my other projects or get in touch to discuss your next project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/projects"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
            >
              View More Projects
            </Link>
            <a
              href="mailto:hello@mateusbolsoni.com"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200 font-medium"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetail