import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

const BlogInner: FC = () => {
  return (
    <section className='blog-area' style={{ background: "#f7f7ef", padding: "50px 0" }}>
      <div className='container'>
        <div className='row align-items-center'>
         <div className='row'>
              <div className='col-xl-6'>
                <div className='blog-wrapper-sm border border-main-600 tw-p-8 tw-rounded-2xl d-flex align-items-center tw-gap-10'>
                  <div className='blog-thumb overflow-hidden tw-rounded-2xl'>
                    <Link className='d-block' href='/10-Things-to-Check-Before-Booking-a-Hotel-in-Patia-Bhubaneswar'>
                      <Image
                        width={209}
                        height={250}
                        className='w-100 h-100 object-fit-cover hover-scale-2 tw-duration-500 tw-rounded-2xl'
                        src='/assets/images/thumbs/abb-1-mobile.webp'
                        alt='thumb'
                      />
                    </Link>
                  </div>
                  <div>
                    <div className='blog-meta d-inline-flex align-items-center tw-gap-4 tw-mb-6'>
                      <span className='bg-main-600 fw-medium text-uppercase tw-rounded-3xl tw-py-1 tw-px-6 text-heading'>
                        29 December 2026
                      </span>
                      {/* <span className='text-heading'>Comments (03)</span> */}
                    </div>
                    <div>
                      <h4 className='blog-title-sm tw-text-7 fw-normal text-capitalize tw-mb-5'>
                        <Link href='/10-Things-to-Check-Before-Booking-a-Hotel-in-Patia-Bhubaneswar'>
                          10 Things to Check Before Booking...
                        </Link>
                      </h4>
                      <div className=''>
                        <Link
                          className='d-inline-flex align-items-center tw-gap-2 text-heading'
                          href='/10-Things-to-Check-Before-Booking-a-Hotel-in-Patia-Bhubaneswar'
                        >
                          Read More{" "}
                          <span className='blog-btn-arrow tw-w-8 tw-h-8 lh-1 d-inline-flex justify-content-center align-items-center rounded-circle tw-text-sm'>
                            <i className='ph ph-arrow-right' />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
            </div>
        </div>
      </div>
    </section>
  );
};

export default BlogInner;
