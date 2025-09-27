import React from 'react';
import { navigation } from '../data';
import { Link } from 'react-scroll';

const Nav = () => {
  return <nav className='hidden lg:flex'>
    <ul className='flex items-center gap-x-12 font-body font-semibold text-sm'>
      {navigation.map((item, index) => {
        return <li key={index}>
          <Link to={item.href} activeClass='active' spy={true} offset={-120} smooth={true} duration={500} className='text-lg font-medium capitalize hover:text-accent-hover transition-all duration-300 cursor-pointer'>
            {item.name}
          </Link>
        </li>;
      })}
    </ul>
    </nav>;
};

export default Nav;