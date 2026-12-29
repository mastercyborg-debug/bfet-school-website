
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays } from 'lucide-react';

import carimg1 from '../../assets/images/staff/carimg1.optimized.webp';
import carimg2 from '../../assets/images/staff/carimg2.optimized.webp';
import carimg3 from '../../assets/images/staff/carimg3.optimized.webp';

const newsItems = [
  {
    image: carimg1,
    category: 'School News',
    date: 'School Update',
    title: 'Creating a Better Learning Experience at BFET Schools',
    description:
      'Discover how we continue to improve our learning environment and educational experience.',
    link: '/news'
  },
  {
    image: carimg2,
    category: 'School Events',
    date: 'Upcoming Event',
    title: 'Celebrating Talent, Creativity and Excellence',
    description:
      'A look at the activities and events that encourage our learners to discover their talents.',
    link: '/news'
  },
  {
    image: carimg3,
    category: 'Student Activities',
    date: 'School Activities',
    title: 'Learning Beyond the Classroom',
    description:
      'Explore the experiences that help our students develop practical skills and confidence.',
    link: '/news'
  }
];

function NewsEvents() {
  return (
    <section id="news" className="container-xxl py-5">
      <div className="container">

        {/* Section Heading */}
        <div className="section-heading text-center mb-5">
          <span className="section-label" data-aos="fade-up">
            NEWS & EVENTS
          </span>

          <h2
            className="mt-2 mb-3"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            Latest From BFET Schools
          </h2>

          <p data-aos="fade-up" data-aos-delay="250">
            Stay connected with the latest school news, upcoming events
            and activities happening in our learning community.
          </p>
        </div>

        {/* News Cards */}
        <div className="row g-4">
          {newsItems.map((item, index) => (
            <div
              className={index === 0 ? 'col-lg-7' : 'col-lg-5'}
              key={item.title}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              data-aos-duration="800"
            >
              <div className={`news-card h-100 ${index === 0 ? 'news-card-featured' : ''}`}>

                <div className="news-image">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="img-fluid w-100"
                    loading="lazy"
                    decoding="async"
                    width="400"
                    height="600"
                  />
                </div>

                <div className="news-content p-3">
                  <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                    <span className="badge bg-primary">
                      {item.category}
                    </span>

                    <small className="text-muted">
                      <CalendarDays className="me-2" size={14} aria-hidden="true" />
                      {item.date}
                    </small>
                  </div>

                  <h5 className="mb-3">{item.title}</h5>

                  <p className="text-muted">
                    {item.description}
                  </p>

                  <Link to={item.link} className="news-link">
                    Read More
                    <ArrowRight className="ms-2" size={16} aria-hidden="true" />
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div
          className="text-center mt-5"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <Link to="/news" className="btn btn-primary px-5 py-3">
            View All News
          </Link>
        </div>

      </div>
    </section>
  );
}

export default NewsEvents;
