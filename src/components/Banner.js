import React from 'react';
import Header from './Header';
import Appointment from './Appointment';
import lawyerImage from '../assets/img/lawyer_banner.png'
const Banner = () => {
  return (
    <section id='home' className='lg:h-full lg:max-h-[800px] bg-gradient-to-t from-[#f8f3ec] to-[#e0c8ac]'>
      
        <Header />
        <div className='container mx-auto h-full lg:h-full pt-32 flex flex-col lg:flex-row items-center justify-between'>
            <div className='flex-1 text-center mx-auto h-full lg:text-left px-8 md:p-0'>
                {/*left side*/}
                <h1 className='font-primary  font-black text-6xl lg:text-7xl text-primary mb-4 lg:mt-[70px] leading-tight lg:leading-[90px]'>Your Problem <br></br> <span className='text-accent'>Our Goal</span></h1>
                <p className='max-w-sm mx-auto mb-[50px] lg:mx-0 lg:max-w-[540px]'>
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Possimus porro voluptas eque illo quae fugit excepturi temporibus quidem reiciendis iusto?
                    </p>
                <div className='lg:absolute mx-auto max-w-[445px] lg:mx-0'> 
                    <Appointment />
                </div>
            </div>
            {/*right side*/}
            <div className='hidden lg:flex flex-1 justify-end cursor-pointer'> 
               <img src={lawyerImage} alt='lawyer banner'/>
                </div>

        </div>
        
    </section>
  );
};

export default Banner;