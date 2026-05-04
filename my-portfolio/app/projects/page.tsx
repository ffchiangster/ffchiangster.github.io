const projects = [
  {
    name: 'Boop',
    description: 'A fun interactive project.',
    image: '/images/boopPic.jpg',
    github: 'https://github.com/ffchiangster',
  },
  {
    name: 'Xyclone',
    description: 'A web application built with React.',
    image: '/images/xyclonepic.jpg',
    github: 'https://github.com/ffchiangster',
  },
  {
    name: 'Math Helper',
    description: 'A tool to help with math problems.',
    image: '/images/mathhelpertestimg.png',
    github: 'https://github.com/ffchiangster',
  },
]

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">Projects</h1>
        <p className="text-gray-400">Things I&apos;ve built</p>
      </div>

      <div className="grid gap-6">
        {projects.map((project) => (
          <div
            key={project.name}
            className="border border-gray-800 rounded-xl p-6 flex flex-col gap-3 hover:border-gray-600 transition-colors"
          >
            <h2 className="text-xl font-semibold">{project.name}</h2>
            <p className="text-gray-400 text-sm">{project.description}</p>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-500 hover:text-white transition-colors w-fit"
            >
              View on GitHub →
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
