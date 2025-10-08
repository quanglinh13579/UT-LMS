import React, { useCallback } from "react";
import CourseCard from "./CourseCard";
import { courses } from "../data/courses";
import { useLmsContext } from "../context/LmsContext";
import { useSearch } from "../hooks/useSearch.js";

function Course() {
  const { query, toggleFavorite, setSelectedItem } = useLmsContext();
  const filteredCourses = useSearch(query, courses);
  const handleSelect = useCallback(
    (courseId) => {
      const course = courses.find((c) => c.id === courseId);
      if (course) {
        setSelectedItem(course);
      }
    },
    [setSelectedItem]
  );

  const handletoggleFavorite = useCallback(
    (courseId) => {
      toggleFavorite(courseId, "course");
    },
    [toggleFavorite]
  );
// Kiểm tra xem người dùng có đang tìm kiếm (query không rỗng)
  const isSearching = query.trim() !== '';
  const hasNoResults = isSearching && filteredCourses.length === 0;

  return (
    <section className="py-5 px-3">
    <div className="container">
    {hasNoResults ? (
      <div className="text-center py-5 bg-white rounded border border-dashed border-secondary">
      <h3 className="text-danger fw-bold">Không tìm thấy kết quả nào</h3>
      <p className="text-muted mt-2">Rất tiếc, không có khóa học nào khớp với từ khóa: <strong>"{query}"</strong>.</p>
      <p className="text-secondary mt-1">Vui lòng kiểm tra lại chính tả hoặc thử các từ khóa khác.</p></div>
    ) : (
    <div className="row g-3">
    {filteredCourses.map((course) => (
      <div key={course.id} className="col-6 col-md-4 col-lg-3">
      <CourseCard
      {...course}
      onSelect={handleSelect}
      toggleFavorite={handletoggleFavorite}/>
    	</div>
    ))}
    </div>
    )}
    </div>
    </section>
  );
}

export default Course;
