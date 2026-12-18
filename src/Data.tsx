import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
export function Data () {
  return (
    <>
    <div className='shadow-bottom'></div>
              <Swiper
                modules={[Navigation, Autoplay]}
                slidesPerView={1}
                autoplay={{ delay: 2000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                spaceBetween={200}
                loop
              >
                <SwiperSlide><img className='data__img' src="https://media-cdn-zspms.kurogame.net/pnswebsite/website2.0/images/1793808000000/ygi76aaoj9yrj3tsnun2idxst7mz9ucm/character.png" alt="Character artwork" /></SwiperSlide>
                <SwiperSlide><img className='data__img' src="https://media-cdn-zspms.kurogame.net/pnswebsite/website2.0/images/1793808000000/wy6c0zkn76n71dshm86myc6czmxs6upm/character.png" alt="Character artwork" /></SwiperSlide>
                <SwiperSlide><img className='data__img' src="https://media-cdn-zspms.kurogame.net/pnswebsite/website2.0/images/1790179200000/9zi8qb9cr69jf3sic0b23hl5ya7sl5wc/character.png" alt="Character artwork" /></SwiperSlide>
                <SwiperSlide><img className='data__img' src="https://media-cdn-zspms.kurogame.net/pnswebsite/website2.0/images/1787068800000/d0fgosq8dlur9sj9f90z216ogbgyi3sl/character.png" alt="Character artwork" /></SwiperSlide>
              </Swiper>
    </>
  )
}