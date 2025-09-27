import React from 'react'

//import testimonial data
import { testimonials } from '../data'
import { Swiper, SwiperSlide } from 'swiper/react'

// import swiper styles
import 'swiper/css'
import 'swiper/css/pagination'
import '../testimonialSlider.css'

// import required modules
import { Pagination, Autoplay } from 'swiper'

const TestimonialSlider = () => {
    return (
        <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ dynamicBullets: true, clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            className='mySwiper'
        >
            {testimonials.map((item, index) => {
                const { text, name, image, position } = item;
                return (
                    <SwiperSlide key={index}>
                        {/* slide */}
                        <div className='relative lg:mt-[34px] before:content-quote p-8'>
                            <p className='mb-6'>{text}</p>
                            <div className='flex items-center gap-4'>
                                <img src={image} alt={name} className='w-12 h-12 rounded-full object-cover' />
                                <div>
                                    <div className='font-semibold'>{name}</div>
                                    <div className='text-sm text-gray'>{position}</div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                );
            })}
        </Swiper>
    )
}
export default TestimonialSlider