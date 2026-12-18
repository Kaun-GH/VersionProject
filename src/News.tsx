import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
export function News() {
  const versions = ['1.9', '1.8', '1.7', '1.6', '1.5', '1.4'];
  return (
    <>
        <div className='shadow-bottom'></div>
        <div>
          <div className='container__news'>
            <div className='container__img'>
              <Swiper
              modules={[Pagination, Autoplay]}
              pagination={{clickable: true}}
              autoplay={{
                delay: 2000,
                pauseOnMouseEnter: true,
                disableOnInteraction: false,
              }}
              slidesPerView={1}
              spaceBetween={0}
              style={{ width: '100%', height: '400px' }}
              >
                <SwiperSlide>
                  <img src="https://media-cdn-zspms.kurogame.net/pnswebsite/website2.0/images/1740326400000/x8kg7hrhnfxa8c9b6m-1740380847125%E7%89%88%E6%9C%ACPV.jpg" alt="Character artwork" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="https://media-cdn-zspms.kurogame.net/pnswebsite/website2.0/images/1740326400000/zz83ifel2mosu3vf2c-1740392929889kv2.jpg" alt="Character artwork" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="https://media-cdn-zspms.kurogame.net/pnswebsite/website2.0/images/1740326400000/kr12xhzflhdpivivsk-1740392859908kv1-1280x800.jpg" alt="Character artwork" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="https://media-cdn-zspms.kurogame.net/pnswebsite/website2.0/images/1730044800000/ikzxx9hcoduvs3020p-1730088413652KV1.jpg" alt="Character artwork" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src="https://media-cdn-zspms.kurogame.net/pnswebsite/website2.0/images/1730217600000/9xrruf744bzz39s1hd-1730281801977KV1.png" alt="Character artwork" />
                </SwiperSlide>
              </Swiper>
            </div>
            <section>
              {versions.map((version, index) => (
                <p
                  key={version}
                  className={index % 2 ? 'ver-color' : ''}
                >
                  New Version {version}
                </p>
              ))}
            </section>
          </div>
        </div>
    </>
  )
}