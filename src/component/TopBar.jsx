 function TopBar() {
    return (
 <div className="container-fluid bg-dark text-light p-0">
        <div className="row gx-0 d-none d-lg-flex">
            <div className="col-lg-7 px-5 text-start">
                <div className="h-100 d-inline-flex align-items-center me-4">
                    <small className="fa fa-map-marker-alt  me-2"></small>
                    <small>18, Ero Family street, Aboru, Iyana Ipaja, Lagos, NIGERIA.</small>
                </div>
                <div className="h-100 d-inline-flex align-items-center">
                    <small className="far fa-clock me-2"></small>
                    <small>Mon - Fri : 06.30 AM - 06.30 PM</small>
                </div>
            </div>
            <div className="col-lg-5 px-5 text-end">
                <div className="h-100 d-inline-flex align-items-center me-4">
                    <small className="fa fa-phone-alt  me-2"></small>
                    <small>+234 808488729</small>
                </div>
                <div className="h-100 d-inline-flex align-items-center mx-n2">
                    <a className="btn btn-square btn-link rounded-0 border-0 border-end border-secondary" href=""><i className="fab fa-facebook-f"></i></a>
                    <a className="btn btn-square btn-link rounded-0 border-0 border-end border-secondary" href=""><i className="fab fa-twitter"></i></a>
                    <a className="btn btn-square btn-link rounded-0 border-0 border-end border-secondary" href=""><i className="fab fa-linkedin-in"></i></a>
                    <a className="btn btn-square btn-link rounded-0" href=""><i className="fab fa-instagram"></i></a>
                </div>
            </div>
        </div>
    </div>);
 }
 export default TopBar;