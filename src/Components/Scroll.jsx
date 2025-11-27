import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css"; 
import banner1 from '../assets/banner1.svg';
import banner2 from '../assets/banner2.svg';
import banner3 from '../assets/banner3.svg';

const Scroll = () => {
  const imgArr = [banner1, banner2, banner3];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 2000,
    slidesToShow: 1,
  };

  return (
    <div className="px-[2vw] mb-[2rem]">
      <Slider {...settings}>
        {imgArr.map((src, idx) => (
          <img key={idx} src={src} alt={`banner-${idx}`} className="rounded-md w-full" />
        ))}
      </Slider>
    </div>
  );
};

export default Scroll;
