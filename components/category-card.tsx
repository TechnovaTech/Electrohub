import Link from 'next/link'

interface CategoryCardProps {
  name: string
  icon: string
}

export function CategoryCard({ name, icon }: CategoryCardProps) {
  return (
    <Link href={`/products?category=${name}`}>
      <div className="bg-white border border-border rounded-lg p-6 text-center hover:shadow-lg hover:border-primary transition-all duration-300 cursor-pointer group">
        <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">{icon}</div>
        <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">{name}</h3>
      </div>
    </Link>
  )
}
