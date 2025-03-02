import Image from "next/image"
import Link from "next/link"
import { CalendarIcon, ClockIcon, UserIcon, ArrowLeft } from "lucide-react"

interface ArticleProps {
  title: string
  subtitle?: string
  author: string
  date: string
  readTime: string
  image: string
  tags?: string[]
  content: string
}

export function ArticleComponent({ title, subtitle, author, date, readTime, image, tags = [], content }: ArticleProps) {
  return (
    <article className="bg-gray-900 text-gray-100 min-h-screen pt-40">
      <div className="container mx-auto px-4 py-4">
        <Link href="/news" className="inline-flex items-center text-white hover:text-blue-300 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Return to News
        </Link>
      </div>
      
      <header className="bg-black text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">{title}</h1>
          {subtitle && <p className="text-xl text-gray-300 mb-6 leading-relaxed">{subtitle}</p>}
          <div className="flex flex-wrap items-center text-sm text-gray-400">
            <div className="flex items-center mr-4 mb-2">
              <UserIcon className="w-4 h-4 mr-2" />
              <span>{author}</span>
            </div>
            <div className="flex items-center mr-4 mb-2">
              <CalendarIcon className="w-4 h-4 mr-2" />
              <span>{date}</span>
            </div>
            <div className="flex items-center mb-2">
              <ClockIcon className="w-4 h-4 mr-2" />
              <span>{readTime}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative h-96 mb-8">
            <Image
              src={image || "/placeholder.svg"}
              alt={title}
              layout="fill"
              objectFit="cover"
              className="rounded-lg"
            />
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {tags.map((tag) => (
                <span key={tag} className="bg-blue-900 text-blue-100 text-xs font-semibold px-2.5 py-0.5 rounded">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="prose prose-lg prose-invert max-w-none leading-relaxed">
            {content.split("\n\n").map((paragraph, index) => (
              <p key={index} className="mb-4 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

