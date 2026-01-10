"use client";

import Image from "next/image";
import data from "@/data.json";
import VideoPlayer from "@/components/VideoPlayer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-8 sm:py-12 md:py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Profile Image */}
            <div className="flex justify-center order-1 md:order-1">
              <div className=" w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] h-[375px] sm:h-[437px] md:h-[500px] relative">
                <Image
                  src={data.profile.image}
                  alt={data.profile.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Profile Info */}
            <div className="text-center md:text-left order-2 md:order-2">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-3 md:mb-4 tracking-tight text-black">
                {data.profile.name}
              </h1>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 font-light tracking-widest mb-6 md:mb-8">
                {data.profile.title}
              </p>

              {/* Social Icons */}
              <div className="flex justify-center md:justify-start gap-3 md:gap-4 mb-6 md:mb-8">
                <a
                  href={data.profile.social.email}
                  className="w-12 h-12 md:w-14 md:h-14 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition"
                  aria-label="Email"
                >
                  <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </a>

                <a
                  href={data.profile.social.instagram}
                  className="w-12 h-12 md:w-14 md:h-14 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition"
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                <a
                  href={data.profile.social.linkedin}
                  className="w-12 h-12 md:w-14 md:h-14 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition"
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>

              </div>

              {/* Location */}
              <div className="flex items-center justify-center md:justify-start gap-2 mb-4 md:mb-6">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-black" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span className="text-black font-medium text-sm md:text-base">{data.profile.location}</span>
              </div>

              {/* Bio */}
              <div className="space-y-1 md:space-y-2 mb-6 md:mb-8 text-black">
                {data.profile.bio.map((line, index) => (
                  <p key={index} className="text-base md:text-lg font-medium">{line}</p>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center md:justify-start">
                <a
                  href={data.profile.cta.primary.link}
                  className="inline-flex items-center justify-center gap-2 bg-black text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold hover:bg-gray-800 transition text-sm md:text-base"
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  {data.profile.cta.primary.text}
                </a>
                <div className="text-center md:text-left">
                  <a
                    href={data.profile.cta.secondary.link}
                    className="inline-block font-semibold hover:underline text-black text-sm md:text-base"
                  >
                    {data.profile.cta.secondary.text}
                  </a>
                  <p className="text-xs md:text-sm text-gray-800 mt-1">{data.profile.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-12 md:py-16 px-4 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-8 md:mb-12">
            {data.brands.title}
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-4 md:gap-6 items-center justify-items-center">
            {data.brands.logos.map((brand, index) => (
              <div
                key={index}
                className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 flex items-center justify-center transition-transform duration-300 hover:scale-110"
              >
                <Image
                  src={brand.image}
                  alt={brand.name}
                  width={120}
                  height={120}
                  className="object-contain w-full h-full"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 md:py-16 px-4 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-8 md:mb-12">
            {data.testimonials.title}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
            {data.testimonials.reviews.map((review, index) => (
              <div key={index} className="bg-white p-5 md:p-6 rounded-lg">
                <div className="mb-3">
                  <p className="font-semibold text-sm md:text-base text-black">{review.name}</p>
                  <p className="text-xs md:text-sm text-gray-700">{review.company}</p>
                </div>
                <div className="flex gap-1 mb-3 star-rating">
                  {[...Array(review.rating)].map((_, i) => (
                    <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm md:text-base text-gray-900">{review.text}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Video Examples Section */}
      <section className="py-16 md:py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-4 md:mb-6 text-black">
            {data.videoExamples.title}
          </h2>
          <div className="section-divider mb-12 md:mb-16"></div>

          {data.videoExamples.categories.map((category, catIndex) => {
            const isHorizontal = category.name === "AMBIENCE FILMS";

            return (
              <div key={catIndex} className="mb-16 md:mb-20">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-center mb-10 md:mb-14 text-black tracking-wider">
                  {category.name}
                </h3>
                <div className={`grid ${isHorizontal ? 'grid-cols-1 gap-8 md:gap-10' : 'lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12'} justify-items-center max-w-6xl mx-auto`}>
                  {category.videos.map((video, vidIndex) => {
                    // Check if this specific video should use horizontal frame
                    const useHorizontalFrame = isHorizontal || video.rotateVertical;

                    return (
                      <div key={vidIndex} className="flex flex-col items-center w-full">
                        {useHorizontalFrame ? (
                          <div className="horizontal-mockup mx-auto">
                            <div className="horizontal-screen">
                              <VideoPlayer
                                src={video.video}
                                title={video.title}
                                thumbnail={video.thumbnail}
                                rotateVertical={video.rotateVertical}
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="phone-mockup mx-auto">
                            <div className="phone-screen">
                              <VideoPlayer
                                src={video.video}
                                title={video.title}
                                thumbnail={video.thumbnail}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 md:py-16 px-4 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white text-center mb-3 md:mb-4">
            {data.services.title}
          </h2>
          <div className="section-divider bg-white mb-6 md:mb-8"></div>
          <p className="text-white text-center mb-8 md:mb-12 tracking-widest text-sm md:text-base">
            {data.services.subtitle}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {data.services.items.map((service, index) => (
              <div key={index} className="text-center">
                <div className="relative h-48 sm:h-56 md:h-64 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-white font-semibold tracking-wider text-sm md:text-base">{service.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section className="py-12 md:py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Footer Image */}
            <div className="flex justify-center order-2 md:order-1">
              <div className="relative w-full max-w-[250px] sm:max-w-[280px] md:max-w-[300px] h-[333px] sm:h-[373px] md:h-[400px] rounded-lg overflow-hidden">
                <Image
                  src={data.footer.image}
                  alt={data.profile.name}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Footer Info */}
            <div className="text-center md:text-left order-1 md:order-2">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6 md:mb-8 text-black">
                {data.footer.title}
              </h2>

              {/* Social Icons */}
              <div className="flex justify-center md:justify-start gap-3 md:gap-4 mb-6 md:mb-8">
                <a
                  href={data.profile.social.email}
                  className="w-12 h-12 md:w-14 md:h-14 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition"
                  aria-label="Email"
                >
                  <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </a>

                <a
                  href={data.profile.social.instagram}
                  className="w-12 h-12 md:w-14 md:h-14 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition"
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                <a
                  href={data.profile.social.linkedin}
                  className="w-12 h-12 md:w-14 md:h-14 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition"
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>

              </div>

              {/* CTA Button */}
              <a
                href={data.profile.cta.primary.link}
                className="inline-flex items-center justify-center gap-2 bg-black text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold hover:bg-gray-800 transition mb-4 md:mb-6 text-sm md:text-base"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                {data.profile.cta.primary.text}
              </a>

              <div className="mt-4">
                <a
                  href={data.profile.cta.secondary.link}
                  className="inline-block font-semibold hover:underline text-black text-sm md:text-base"
                >
                  {data.profile.cta.secondary.text}
                </a>
                <p className="text-xs md:text-sm text-gray-800 mt-1">{data.profile.email}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
