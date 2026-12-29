
function PrincipalsDesk() {
  return (
    <section className="principals-desk py-5">
      <div className="container py-4">
        <div className="row g-5 align-items-center">

          {/* Principal's portrait placeholder */}
          <div className="col-lg-5" data-aos="fade-right">
            <div className="principal-portrait">
              <div className="principal-initials">NE</div>
              <span>Principal's Photograph</span>
            </div>
          </div>

          {/* Principal's message */}
          <div className="col-lg-7" data-aos="fade-left">
            <span className="section-label">A MESSAGE FROM OUR LEADERSHIP</span>

            <h2 className="section-title mt-2">
              From the Principal's Desk
            </h2>

            <div className="principal-quote">
              "At BFET, we ignite intellectual fire and moral compass.
              Every child who walks through our gates is not just a
              student — they are a promise waiting to unfold."
            </div>

            <p className="principal-message">
              Our leadership combines academic rigour with character formation.
              We believe that every learner has a unique purpose and works
              alongside the faculty to help each child discover and develop
              their potential.
            </p>

            <p className="principal-message">
              At BFET Schools, we strive to ensure that our graduates
              leave with strong academic foundations, confidence,
              integrity and the resilience to contribute meaningfully
              to a changing world.
            </p>

            <div className="principal-profile">
              <h3>Principal</h3>
              <span>BFET Schools</span>
              <p>
                Academic and character development
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default PrincipalsDesk;
