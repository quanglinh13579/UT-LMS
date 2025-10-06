import { Swiper, SwiperSlide } from "swiper/react";
  import { Pagination } from "swiper/modules";
  import "swiper/css";
  import "swiper/css/pagination";
  import CourseCard from "./CourseCard";
  import { courses } from "../data/courses";
  import { useLmsContext } from "../context/LmsContext";
  import { useCallback } from "react";
  import { useSearch } from "../hooks/useSearch";

  function Course() {
    const { query, toggleFavorite, setSelectedItem} = useLmsContext();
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

    return (
      <section className="course">
        <div className="course-block">
          <Swiper
            modules={[Pagination]}
            spaceBetween={20}
            slidesPerView={3.5}
            pagination={{ clickable: true }}
          >
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <SwiperSlide key={course.id}>
                  <CourseCard {...course}
                  onSelect={handleSelect}
                  toggleFavorite={handletoggleFavorite}/>
                </SwiperSlide>
              ))
            ) : (
              <p>Không tìm thấy khóa học</p>
            )}
          </Swiper>
        </div>
      </section>
    );
  }

  export default Course;