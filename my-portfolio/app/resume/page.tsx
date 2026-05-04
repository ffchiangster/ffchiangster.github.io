export default function ResumePage() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Resume</h1>
          <p className="text-gray-400">My experience and skills</p>
        </div>
        <a
          href="/resume.pdf"
          download
          className="text-sm px-4 py-2 border border-gray-700 rounded-lg text-gray-300 hover:text-white hover:border-gray-500 transition-colors"
        >
          Download PDF
        </a>
      </div>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold border-b border-gray-800 pb-2">Experience</h2>
        <p className="text-gray-500 text-sm italic">Add your experience here</p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold border-b border-gray-800 pb-2">Education</h2>
        <p className="text-gray-500 text-sm italic">Add your education here</p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold border-b border-gray-800 pb-2">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {['JavaScript', 'TypeScript', 'React', 'Node.js', 'Next.js'].map((skill) => (
            <span key={skill} className="text-sm px-3 py-1 bg-gray-800 rounded-full text-gray-300">
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  )
}
