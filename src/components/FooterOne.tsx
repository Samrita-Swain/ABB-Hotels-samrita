import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

const FooterOne: FC = () => {
  return (
    <footer
      className='footer background-img position-relative z-1 overflow-hidden '
      data-background-image='assets/images/thumbs/footer-bg.jpg'
    >
      <div className='container'>
        <div className='row justify-content-center'>
          <div className='col-xl-8'>
            <div className='cursor-content tp-cursor-point-area_ pt-120 tw-pb-18 tw_fade_anim'>
              <h2 className='cursor-text text-center tw-text-15 fw-normal text-white'>
                ABB Hotel – Where Every Stay Defines Elegance.
              </h2>
            </div>
          </div>
        </div>
      </div>
      <div className='footer-center-space position-relative z-1'>
        <div className='container container-two'>
          <div className='footer-center-border tw-pt-4'>
            <div className='row gy-5'>
              <div
                className='col-xl-6 col-lg-6 col-md-8 col-sm-12 col-xs-12 aos-init aos-animate'
                data-aos='fade-up'
                data-aos-duration={1200}
              >
                <div className='footer-col-1 tw_fade_anim' data-delay='.3'>
                  <h4 className='cursor-big tw-text-9 fw-normal text--white tw-mb-8'>
                    Get news &amp; update
                    <br /> electricty today
                  </h4>
                  <form
                    action='#'
                    className='tw-mt-6 position-relative form-submit d-flex tw-gap-2 align-items-center tw-mb-4 flex-wrap'
                  >
                    <input
                      type='email'
                      className='form-control tw-w-288-px  bg-white shadow-none border border-neutral-700 text-heading tw-ps-6 tw-pe-13 focus-border-main-600 tw-h-14 tw-placeholder-text-neutral-700 focus-tw-placeholder-text-hidden tw-placeholder-transition-2'
                      placeholder='Email...'
                      required
                    />
                    <button
                      type='submit'
                      className='tw-btn-hover-white bg-main-600 text-heading fw-bold tw-py-4 tw-px-8 tw-rounded-md transition-all d-flex tw-gap-3'
                    >
                      Sign Up{" "}
                      <span>
                        <i className='ph ph-paper-plane-tilt' />
                      </span>
                    </button>
                  </form>
                  <p className='font-heading fw-normal text-white'>
                    By subscribing, you’re accept{" "}
                    <Link
                      className='text-main-600 hover-text-white text-decoration-underline'
                      href='/privacy-policy'
                    >
                      Privacy Policy
                    </Link>
                  </p>
                </div>
              </div>
              <div
                className='col-xl-2 col-lg-6 col-md-4 col-sm-6 col-xs-6 aos-init aos-animate'
                data-aos='fade-up'
                data-aos-duration={400}
              >
                <div className='footer-col-2 tw_fade_anim' data-delay='.5'>
                  <h4 className='cursor-big tw-text-505 fw-normal text--white tw-mb-8'>
                    Quick Links
                  </h4>
                  <ul className='d-flex flex-column tw-gap-4'>
                    <li>
                      <Link
                        href='#about'
                        className='text--white hover-text-main-600 hover-underline'
                      >
                        About Us
                      </Link>
                    </li>
                    <li>
                      <Link
                        href='/gallery'
                        className='text--white hover-text-main-600 hover-underline'
                      >
                        Elegant Gallery
                      </Link>
                    </li>
                    <li>
                      <Link
                        href='#service'
                        className='text--white hover-text-main-600 hover-underline'
                      >
                        Our Services
                      </Link>
                    </li>
                    <li>
                      <Link
                        href='#accommodation'
                        className='text--white hover-text-main-600 hover-underline'
                      >
                        Accommodation
                      </Link>
                    </li>
                    <li>
                      <Link
                        href='/blog'
                        className='text--white hover-text-main-600 hover-underline'
                      >
                        Blogs
                      </Link>
                    </li>

                  </ul>
                </div>
              </div>
              <div
                className='col-xl-2 col-lg-6 col-md-8 col-sm-6 col-xs-6 aos-init aos-animate'
                data-aos='fade-up'
                data-aos-duration={600}
              >
                <div className='footer-col-3 tw_fade_anim' data-delay='.7'>
                  <h4 className='cursor-big tw-text-505 fw-normal text--white tw-mb-8'>
                    Our Policies
                  </h4>
                  <ul className='d-flex flex-column tw-gap-4'>
                    <li>
                      <Link
                        href='/privacy-policy'
                        className='text--white hover-text-main-600 hover-underline'
                      >
                        Privacy Policy
                      </Link>
                    </li>
                    <li>
                      <Link
                        href='/refund-policy'
                        className='text--white hover-text-main-600 hover-underline'
                      >
                        Refund Policy
                      </Link>
                    </li>
                    <li>
                      <Link
                        href='/terms-and-conditions'
                        className='text--white hover-text-main-600 hover-underline'
                      >
                        Terms & Conditions
                      </Link>
                    </li>

                    <li>
                      <Link
                        href='/support24x7'
                        className='text--white hover-text-main-600 hover-underline'
                      >
                        Support 24/7
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div
                className='col-xl-2 col-lg-6 col-md-4 col-sm-6 col-xs-6 aos-init aos-animate'
                data-aos='fade-up'
                data-aos-duration={400}
              >
                <div className='footer-col-4 tw_fade_anim' data-delay='.9'>
                  <h4 className='cursor-big tw-text-505 fw-normal text--white tw-mb-8'>
                    Our Services
                  </h4>
                  <ul className='d-flex flex-column tw-gap-4'>

                    <li>
                      <Link href='#service' className='text--white hover-text-main-600 hover-underline'>
                        Guest Care
                      </Link>
                    </li>
                    <li>
                      <Link href='#service' className='text--white hover-text-main-600 hover-underline'>
                        24/7 Room Service
                      </Link>
                    </li>
                    <li className='mb-0'>
                      <Link href='#service' className='text--white hover-text-main-600 hover-underline'>
                        Guest Hospitality
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='container'>
        {/* bottom Footer */}
        <div className='footer-bottom tw-py-3'>
          <div className='container container-two'>
            <div className='footer-bottom-wrap d-flex align-items-center justify-content-between tw-gap-4 flex-wrap'>
              <div className='mb-0 aos-init tw_fade_anim' data-delay='.3'>
                <Link href='/' className=''>
                  <Image
                    width={80}
                    height={20}
                    src='/assets/images/abb-hotel/logo-golden.webp'
                    alt='Logo'
                  />
                </Link>
              </div>
              <ul
                className='footer-bottom-social d-flex align-items-center tw-gap-6 aos-init tw_fade_anim'
                data-delay='.5'
              >
                <li>
                  <Link
                    href='https://www.facebook.com/people/ABB-Hotels/61596589056036/?mibextid=wwXIfr&rdid=gs6nFhEFIKcYLHud&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1DoQsFotcL%2F%3Fmibextid%3DwwXIfr'
                    className='text--white tw-text-lg hover-text-main-600'
                  >
                    <i className='ph-bold ph-facebook-logo' />
                  </Link>
                </li>
                {/* <li>
                  <Link
                    href='https://www.twitter.com'
                    className='text--white tw-text-lg hover-text-main-600'
                  >
                    <i className='ph-bold ph-twitter-logo' />
                  </Link>
                </li> */}
                {/* <li>
                  <Link
                    href='https://www.linkedin.com'
                    className='text--white tw-text-lg hover-text-main-600'
                  >
                    <i className='ph-bold ph-instagram-logo' />
                  </Link>
                </li> */}
                {/* <li>
                  <Link
                    href='https://www.pinterest.com'
                    className='text--white tw-text-lg hover-text-main-600'
                  >
                    <i className='ph-bold ph-dribbble-logo' />
                  </Link>
                </li> */}
                <li>
                  <Link
                    href='https://www.instagram.com/abbhotels_official/'
                    className='text--white tw-text-lg hover-text-main-600'
                  >
                    <i className='ph-bold ph-instagram-logo' />
                  </Link>
                </li>
              </ul>
              <p
                className='text--white text-line-1 fw-medium tw-text-lg aos-init tw_fade_anim'
                data-delay='.7'
              >
                Powered by{" "}
                <Link
                  href='/'
                  className='fw-semibold text-main-600 hover-underline hover-text-white'
                >
                  <Image src='/assets/images/abb-hotel/crushaders-logo.webp' width={100} height={30} alt='Logo' />
                </Link>

              </p>
            </div>
          </div>
        </div>
      </div>
       {/* Floating Call & WhatsApp Buttons */}
      <div className="floating-contact-buttons">

        {/* Call Button */}
        <a
          href="tel:+917077490555"
          className="floating-contact-btn call-btn"
          aria-label="Call ABB Hotel at 70774 90555"
          title="Call Now"
        >
          <i className="ph-fill ph-phone" aria-hidden="true" />
        </a>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/917077490555"
          target="_blank"
          rel="noopener noreferrer"
          className="floating-contact-btn whatsapp-btn"
          aria-label="Chat with ABB Hotel on WhatsApp"
          title="WhatsApp"
        >
          <i className="ph-fill ph-whatsapp-logo" aria-hidden="true" />
        </a>

      </div>
    </footer>
  );
};

export default FooterOne;
