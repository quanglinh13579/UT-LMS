import React, { useCallback } from "react";
import CourseCard from "./CourseCard";
import { courses } from "../data/courses";
import { useLmsContext } from "../context/LmsContext";
import { useSearch } from "../hooks/useSearch.js";

function Course() {
  const { query, toggleFavorite, setSelectedItem, favorites } = useLmsContext();
  const filteredCourses = useSearch(query, courses);

  const handleSelect = useCallback(
    (courseId) => {
      const course = courses.find((c) => c.id === courseId);
      if (course) setSelectedItem(course);
    },
    [setSelectedItem]
  );

  const handleToggleFavorite = useCallback(
    (courseId) => toggleFavorite(courseId, "course"),
    [toggleFavorite]
  );

  const isSearching = query.trim() !== "";
  const hasNoResults = isSearching && filteredCourses.length === 0;

  return (
    <section className="py-24 px-42 md:py-16 md:px-24 sm:py-6 sm:px-5">
      <div className="container mx-auto">
        {hasNoResults ? (
          <div className="text-center py-10 bg-white rounded border-2 border-dashed border-gray-400">
            <h3 className="text-red-500 font-bold text-xl mb-2">Không tìm thấy kết quả nào</h3>
            <p className="text-gray-500">
              Rất tiếc, không có khóa học nào khớp với từ khóa: <strong>"{query}"</strong>.
            </p>
            <p className="text-gray-400 mt-1">Vui lòng kiểm tra lại chính tả hoặc thử các từ khóa khác.</p>
          </div>
        ) : (
          <div className="flex flex-wrap justify-between gap-5 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-400">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="flex-1 min-w-[45%] sm:min-w-[48%] md:min-w-[32%] lg:min-w-[16.66%]"
              >
                <CourseCard
                  {...course}
                  onSelect={handleSelect}
                  toggleFavorite={handleToggleFavorite}
                  isLiked={favorites.includes(course.id)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Course;
