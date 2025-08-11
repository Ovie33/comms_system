interface Course {
  id: number;
  code: string;
  name: string;
  instructor: string;
  credits: number;
  progress: number;
}

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="border border-theme-primary rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
        <div className="flex-1 mb-2 sm:mb-0">
          <h3 className="font-semibold text-theme-primary text-sm sm:text-base">
            {course.code}: {course.name}
          </h3>
          <p className="text-xs sm:text-sm text-theme-secondary mt-1">
            {course.instructor} • {course.credits} credits
          </p>
        </div>
        <span className="text-sm font-medium text-blue-600 dark:text-blue-400 self-start sm:self-center">
          {course.progress}%
        </span>
      </div>
      <div className="w-full bg-progress rounded-full h-2">
        <div
          className="bg-progress-fill h-2 rounded-full transition-all duration-300"
          style={{ width: `${course.progress}%` }}
        ></div>
      </div>
    </div>
  );
}
