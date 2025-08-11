import Link from 'next/link';

interface HeaderProps {
  title?: string;
  showBackButton?: boolean;
  backHref?: string;
  studentId?: string;
  studentName?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
}

export function Header({
  title = "UniComms",
  showBackButton = false,
  backHref = "/",
  studentId,
  studentName,
  breadcrumbs = []
}: HeaderProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <Link href="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {title}
            </Link>
            
            {breadcrumbs.length > 0 && (
              <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                {breadcrumbs.map((crumb, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    {crumb.href ? (
                      <Link href={crumb.href} className="hover:text-blue-600 dark:hover:text-blue-400">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-gray-900 dark:text-white">{crumb.label}</span>
                    )}
                    {index < breadcrumbs.length - 1 && <span>/</span>}
                  </div>
                ))}
              </nav>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {showBackButton && (
              <Link
                href={backHref}
                className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
              >
                ← Back
              </Link>
            )}
            
            {studentId && (
              <span className="text-sm text-gray-600 dark:text-gray-300">
                Student ID: {studentId}
              </span>
            )}
            
            {studentName && (
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  {getInitials(studentName)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
