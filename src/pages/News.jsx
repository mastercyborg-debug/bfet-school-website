import { CalendarDays } from 'lucide-react';
import carimg1 from '../assets/images/staff/carimg1.optimized.webp';
import carimg2 from '../assets/images/staff/carimg2.optimized.webp';
import carimg3 from '../assets/images/staff/carimg3.optimized.webp';
import heroImage from '../assets/images/hero/hero1.optimized.webp';

const newsItems = [
  { image: carimg1, category: 'School News', title: 'Creating a Better Learning Experience', text: 'BFET Schools continues to strengthen its learning environment, teaching resources and community support.' },
  { image: carimg2, category: 'Student Life', title: 'Learning Beyond the Classroom', text: 'Activities and shared experiences help learners develop confidence, curiosity and practical skills.' },
  { image: carimg3, category: 'School Community', title: 'Celebrating Creativity and Excellence', text: 'We recognise the talent and achievements that help our learners grow academically and personally.' },
];

function News() {
  return (
    <main>
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="about-hero-overlay">
          <div className="container text-center">
            <span className="about-hero-label">SCHOOL UPDATES</span>
            <h1>News & Events</h1>
            <p>Stories and highlights from the BFET Schools community.</p>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row g-4">
          {newsItems.map((item) => (
            <article className="col-lg-4 col-md-6" key={item.title}>
              <div className="news-card h-100">
                <div className="news-image">
                  <img src={item.image} alt={item.title} className="img-fluid w-100" loading="lazy" />
                </div>
                <div className="news-content p-4">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="badge bg-primary">{item.category}</span>
                    <small className="text-muted"><CalendarDays size={14} className="me-1" /> School Update</small>
                  </div>
                  <h2 className="h5">{item.title}</h2>
                  <p className="text-muted mb-0">{item.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default News;
