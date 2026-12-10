
"use client";

import { useState } from "react";

type FAQ = {
  question: string;
  answer: React.ReactNode;
schemaAnswer?: string;
  points?: { label: string; value?: string }[];
  closing?: string;
};

const faqs: FAQ[] = [
  {
    question: "What are the room rates at ABB Hotel?",
    answer:
      "Room rates at ABB Hotel vary depending on your travel dates, season and room category. We offer comfortable accommodation at budget-friendly prices. Visit our official website to check the latest room rates and availability for your preferred dates.",
  },
  {
    question: "What types of rooms are available at ABB Hotel?",
    answer:
      "ABB Hotel offers spacious and comfortable rooms designed to make your stay relaxing. Our rooms feature king-size beds and additional sofa seating, providing ample space to unwind after a busy day. Each room is thoughtfully arranged to offer a pleasant stay.",
  },
  {
    question: "What are the check-in and check-out timings at ABB Hotel?",
    answer:
      "Our standard check-in time is 12:00 PM, and check-out time is 11:00 AM. If you require an early check-in or late check-out, please inform us in advance. We will do our best to accommodate your request, subject to availability.",
  },
  {
    question: "Which popular places and landmarks are near ABB Hotel?",
    answer:
      "ABB Hotel is located in Sishu Vihar, Patia, Bhubaneswar, with convenient access to several popular destinations and important landmarks in the city. The approximate distances from the hotel are:",
    points: [
      { label: "Patia Square", value: "100 m" },
      { label: "KIIT University", value: "1 km" },
      { label: "Infocity", value: "1.2 km" },
      { label: "Nandankanan Zoological Park", value: "6.5 km" },
      { label: "KIMS Hospital", value: "2.9 km" },
      { label: "L V Prasad Eye Institute", value: "2.4 km" },
    ],
    closing:
      "With easy access to these key locations, ABB Hotel offers a convenient stay for guests visiting Bhubaneswar for business, education, medical appointments or leisure.",
  },
  {
    question: "What facilities and amenities are available at ABB Hotel?",
    answer:
      "We provide essential facilities and services to make your stay comfortable and convenient, including:",
    points: [
      { label: "24-hour front desk assistance" },
      { label: "Free Wi-Fi" },
      { label: "Housekeeping and room cleaning" },
      { label: "Free parking facilities" },
      { label: "Travel assistance" },
      { label: "CCTV surveillance" },
      { label: "Lift facility" },
      { label: "Comfortable sitting area" },
    ],
  },
  {
  question: "How can I book a room at ABB Hotel?",
  answer: (
    <>
      You can book your stay directly through the booking option on our official website.
      Alternatively, you can check room availability and compare prices on popular
      booking platforms such as <b>MakeMyTrip, Agoda, Cleartrip, Expedia and Booking.com</b>.
      For booking assistance or any enquiries, feel free to contact our team directly.
    </>
  ),
},
  {
    question: "What safety and security measures are available at ABB Hotel?",
    answer:
      "We provide the following security measures to ensure our guests have a safe and comfortable stay:",
    points: [
      { label: "CCTV surveillance in common areas" },
      { label: "Secure room locks and access control" },
      { label: "Fire extinguishers" },
      { label: "24/7 reception and security assistance" },
      { label: "Emergency support" },
    ],
  },
  {
    question:
      "Can I request additional amenities or special arrangements during my stay?",
    answer:
      "Yes, you can contact our team in advance if you need additional amenities or special arrangements during your stay. We will do our best to accommodate your requirements, subject to availability, to make your visit more comfortable.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) =>
      current === index ? null : index
    );
  };

  // FAQ structured data for search engines
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => {
      const answerText = [
        faq.answer,
        ...(faq.points?.map((point) =>
          point.value
            ? `${point.label} – ${point.value}`
            : point.label
        ) ?? []),
        faq.closing ?? "",
      ]
        .filter(Boolean)
        .join(" ");

      return {
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answerText,
        },
      };
    }),
  };

  return (
    <section className="abb-faq-section py-120" id="faqs">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <div className="abb-faq-container container">

        {/* LEFT CONTENT */}
        <div className="abb-faq-intro">

            <div className='section-wrapper tw-mb-14'>
                <h6 className='section-subtitle tw-text-xl fw-medium text-uppercase tw-mb-4 text-main-600'>
                 ABB HOTEL – GUEST INFORMATION
                </h6>
                <h2 className='section-title fw-normal tw-mb-7 tw-char-animation'>
                   Frequently Asked Questions
                </h2>
<p className='tw-text-lg'>
Have questions about our hotel rooms, amenities
            or nearby attractions? We have compiled answers
            to common questions to help you plan your stay
            and make informed booking decisions.
                </p>
              </div>


          <div className="abb-faq-info">
            <div className="abb-faq-info-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                width="25"
                height="25"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v5M12 8h.01" />
              </svg>
            </div>

            <div>
              <h4>Plan Your Stay With Confidence</h4>
              <p>
                Everything you need to know before booking
                your stay at ABB Hotel, Bhubaneswar.
              </p>
            </div>
          </div>

          <div className="abb-faq-highlight">
            <span>08</span>
            <div>
              <h4>Common Questions</h4>
              <p>Helpful answers for a comfortable stay.</p>
            </div>
          </div>
        </div>

        {/* RIGHT FAQ ACCORDION */}
        <div className="abb-faq-list">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                className={`abb-faq-item ${
                  isActive ? "active" : ""
                }`}
                key={index}
              >
                <button
                  type="button"
                  className="abb-faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isActive}
                  aria-controls={`abb-faq-answer-${index}`}
                >
                  <span className="abb-faq-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="abb-faq-question-text">
                    {faq.question}
                  </span>

                  <span className="abb-faq-icon">
                    {isActive ? "−" : "+"}
                  </span>
                </button>

                <div
                  id={`abb-faq-answer-${index}`}
                  className="abb-faq-answer-wrapper"
                  aria-hidden={!isActive}
                  style={{
                    gridTemplateRows: isActive ? "1fr" : "0fr",
                  }}
                >
                  <div className="abb-faq-answer-inner">
                    <div className="abb-faq-answer-content">
                      <p className="fw-medium tw-text-lg">{faq.answer}</p>

                      {faq.points && (
                        <ul className="abb-faq-points">
                          {faq.points.map((point, i) => (
                            <li key={i}>
                              <span className="abb-faq-bullet">
                                ✓
                              </span>
                              <span className="abb-faq-point-label">
                                {point.label}
                              </span>
                              {point.value && (
                                <strong>{point.value}</strong>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}

                      {faq.closing && (
                        <p className="abb-faq-closing">
                          {faq.closing}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
