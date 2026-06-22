interface PolicyPageProps {
  title: string
  content: string
  lastUpdated?: string
}

export default function PolicyPage({ title, content, lastUpdated }: PolicyPageProps) {
  const formatContent = (text: string) => {
    const sections = text.split('\n\n')
    
    return sections.map((section, index) => {
      const isHeading = /^[A-Z0-9. ]+$/.test(section.trim()) || /^\d+\./.test(section.trim())
      
      if (isHeading && section.length < 100) {
        if (index === 0 || section === section.toUpperCase()) {
          return (
            <h2 key={index} className="text-xl font-bold text-gray-900 mt-8 mb-4 first:mt-0">
              {section}
            </h2>
          )
        }
        return (
          <h3 key={index} className="text-lg font-semibold text-gray-900 mt-6 mb-3">
            {section}
          </h3>
        )
      }
      
      const lines = section.split('\n')
      return (
        <div key={index} className="mb-4">
          {lines.map((line, lineIndex) => (
            <p key={lineIndex} className="text-gray-600 leading-relaxed">
              {line}
            </p>
          ))}
        </div>
      )
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 md:py-16">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {title}
            </h1>
            {lastUpdated && (
              <p className="text-sm text-gray-500 mb-8">Last Updated: {lastUpdated}</p>
            )}
            <div className="prose prose-gray max-w-none">
              {formatContent(content)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
