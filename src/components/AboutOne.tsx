import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

const AboutOne: FC = () => {
  return (
    <section className='about-area' id='about'>
      <div className='container'>
        <div className='row'>
          <div className='col-xl-5 col-lg-8'>
            <div
              className='about-thumb position-relative z-1 tw_fade_anim'
              data-delay='.3'
            >
              <div>
                <Image
                  width={408}
                  height={550}
                  src='/assets/images/abb-hotel/exterior/50.webp'
                  alt='thumb'
                  style={{ height: '550px', objectFit: 'cover', borderRadius: '8px' }}
                />
              </div>
              <div className='about-thumb-2 position-absolute d-none d-md-block'>
                <Image
                  width={381}
                  height={523}
                  src='/assets/images/abb-hotel/interior/10.webp'
                  alt='thumb'
                  style={{ height: '450px', objectFit: 'cover', borderRadius: '8px' }}
                />
              </div>
            </div>
          </div>
          <div className='col-xl-7'>
            <div
              className='about-wrapper tw-ps-14 tw_fade_anim'
              data-delay='.5'
            >
              <div className='section-wrapper tw-mb-14'>
                <h6 className='section-subtitle tw-text-xl fw-medium text-uppercase tw-mb-4 text-main-600'>
                  A COMMITMENT
TO QUALITY HOSPITALITY.
                </h6>
                <h2 className='section-title fw-normal tw-mb-7 tw-char-animation'>
                  Luxury, Comfort &amp; Hospitality – Reasons to Stay With Us
                </h2>
                <p className='tw-text-lg'>
                 Welcome to ABB Hotel, your trusted destination for a comfortable stay in Patia,
Bhubaneswar. With warm hospitality, clean rooms, reasonable pricing and helpful staff,
we aim to make every guest feel welcome. Together, these make us a worthwhile choice
for those looking for the best hotel in Patia, Bhubaneswar.</p>
<br />
<p className='tw-text-lg'>
If you are searching for hotels near KIIT University, ABB Hotel offers a convenient place
to stay, helping you save travel time when visiting the university or nearby areas. Our
hotel is also close to Infocity, making it a practical choice for business and leisure
travellers. From check-in to check-out, we focus on providing a pleasant, relaxing and
hassle-free stay.
                </p>
              </div>
              <div
                className='gallery-two-btn d-flex justify-content-start tw_fade_anim'
                data-delay='.5'
              >
                <Link
                  className='tw-btn-hover-black bg-main-600 tw-py-5 tw-px-12 text-capitalize text-heading font-heading d-inline-flex align-items-center tw-gap-2 tw-rounded-lg'
                  href='https://abbhotels.bookingjini.in/'
                >
                  Book Now{" "}
                  <span className='d-inline-block lh-1 tw-text-lg'>
                    <i className='ph ph-arrow-up-right' />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutOne;
