import React, { useState } from 'react';
import barsIcon from '../assets/img/bars.png';
import closeIcon from '../assets/img/close.png';
import { navigation } from '../data';
import { Link } from 'react-scroll';

const NavMobile = () => {
  const [isOpen, setIsOpen] = useState(false);
  return <nav className='lg:hidden relative z-20'>
  {/* menu icon */}
  <button onClick={() => setIsOpen(true)} aria-label='Open menu'>
    <img src={barsIcon} alt='bars icon' />
  </button>
  {/* nav list (overlay) */}
  <ul className={`${isOpen ? 'translate-x-0' : 'translate-x-full'} fixed inset-0 bg-primary text-white transition-transform duration-300 ease-out flex flex-col items-center justify-center space-y-8 text-lg`}>
    {/* close button */}
    <button className='absolute top-4 right-4' onClick={() => setIsOpen(false)} aria-label='Close menu'>
      <img src={closeIcon} alt='close icon' />
    </button>
    {navigation.map((item, index) => {
      return <li key={index}>
        <Link to={item.href} activeClass='active' spy={true} offset={-200} smooth={true} duration={500} onClick={() => setIsOpen(false)} className='text-lg font-medium capitalize hover:text-accent-hover transition-all duration-300 cursor-pointer'>
          {item.name}
        </Link>
      </li>;
    })}
  </ul>
</nav>;
};

export default NavMobile;