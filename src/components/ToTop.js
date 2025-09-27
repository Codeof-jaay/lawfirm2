import React, { useEffect, useState } from 'react';
// import react scroll
import { animateScroll as scroll } from 'react-scroll';
import {FaChevronUp} from 'react-icons/fa';

const ToTop = () => {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShow(window.scrollY >= 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <button
            onClick={() => scroll.scrollToTop()}
            className={`${show ? 'flex' : 'hidden'} justify-center items-center bg-primary-hover text-white w-12 h-12 fixed z-10 right-8 bottom-16 lg:bottom-8 rounded-sm cursor-pointer text-sm`}
        >
            <FaChevronUp />
        </button>
    );
}
export default ToTop;