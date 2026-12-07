 import { Clock3, MapPin, Phone } from 'lucide-react';
 import {
   FacebookLogo,
   InstagramLogo,
   LinkedinLogo,
   TwitterLogo,
 } from '@phosphor-icons/react';

 function TopBar() {
    return (
 <div className="container-fluid topbar text-light p-0">
        <div className="row gx-0 d-none d-lg-flex">
            <div className="col-lg-7 px-5 text-start">
                <div className="h-100 d-inline-flex align-items-center me-4">
                    <MapPin className="me-2" size={14} aria-hidden="true" />
                    <small>18, Ero Family street, Aboru, Iyana Ipaja, Lagos, NIGERIA.</small>
                </div>
                <div className="h-100 d-inline-flex align-items-center">
                    <Clock3 className="me-2" size={14} aria-hidden="true" />
                    <small>Mon - Fri : 06.30 AM - 06.30 PM</small>
                </div>
            </div>
            <div className="col-lg-5 px-5 text-end">
                <div className="h-100 d-inline-flex align-items-center me-4">
                    <Phone className="me-2" size={14} aria-hidden="true" />
                    <small>+234 808488729</small>
                </div>
                <div className="h-100 d-inline-flex align-items-center mx-n2">
                    <a className="btn btn-square btn-link rounded-0 border-0 border-end border-secondary" href="" aria-label="Facebook">
                      <FacebookLogo size={16} weight="fill" aria-hidden="true" />
                    </a>
                    <a className="btn btn-square btn-link rounded-0 border-0 border-end border-secondary" href="" aria-label="Twitter">
                      <TwitterLogo size={16} weight="fill" aria-hidden="true" />
                    </a>
                    <a className="btn btn-square btn-link rounded-0 border-0 border-end border-secondary" href="" aria-label="LinkedIn">
                      <LinkedinLogo size={16} weight="fill" aria-hidden="true" />
                    </a>
                    <a className="btn btn-square btn-link rounded-0" href="" aria-label="Instagram">
                      <InstagramLogo size={16} weight="fill" aria-hidden="true" />
                    </a>
                </div>
            </div>
        </div>
    </div>);
 }
 export default TopBar;