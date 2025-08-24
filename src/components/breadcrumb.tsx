import Link from "next/link";

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
  if (!items || items.length === 0) return null;

  return (
    <nav 
      className={`bg-gray-100 w-full py-3 ${className}`}
      aria-label="Breadcrumb"
    >
      <ol className="flex items-center space-x-2 text-sm max-w-6xl mx-auto px-4">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            {index > 0 && (
              <svg
                className="flex-shrink-0 mx-2 h-4 w-4 text-gray-400"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" />
              </svg>
            )}
            
            {index === items.length - 1 ? (
              // 当前页面（最后一项）不需要链接
              <span 
                className="text-gray-900 font-bold capitalize"
                aria-current="page"
              >
                {item.name}
              </span>
            ) : (
              // 其他项目显示为链接
              <Link 
                href={item.url}
                className="text-gray-600 hover:text-brand transition-colors font-bold hover:underline"
              >
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
