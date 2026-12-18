import './App.css'
import { Header } from './Header.tsx'
import { NavigationApp } from './Navigation.tsx';
import { Home } from './Home.tsx';
import { useState, useEffect } from 'react';
import 'swiper/css';
import { News } from './News.tsx';
import { Data } from './Data.tsx';

function App() {
  const [activeId, setActiveId] = useState('#Home');

  type label = {
    [Key: string]: [string, number],
  }

  const LABELS: label = {
    News: ['News', 2],
    Data: ['Data', 3],
    Others: ['Others', 4]
  } as const


  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          history.replaceState(null, '', '#' + entry.target.id);
          setActiveId(entry.target.id);
        }
      });
    }, { rootMargin: '-60% 0px -60% 0px' });

    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className='app'>
        <section className='wallpaper' id="Home">
          <div className='shadow-bottom'></div>
          <Header />
          <div className={activeId === 'Home' ? 'info--hide' : 'info--active'}>
            <div className='shadow-top'></div>
            <p>Page 0/{LABELS[activeId]?.[1]}</p>
            <h2>
              {LABELS[activeId]?.[0]}
            </h2>
            <p>Page 0/4</p>
          </div>
          <NavigationApp />
          <Home />
        </section>
        <section id="News" className='news'>
          <News />
        </section>
        <section id="Data" className='data'>
          <Data/>
        </section>
        <section id="Others" className='others'>
          <div>
            <ul className='block__ul'>
              <li className='block__li-1'><p><a href="#Data">About</a></p></li>
              <li className='block__li-2'><p><a href="#Data">Wiki</a></p></li>
              <li className='block__li-3'><p><a href="#Data">More</a></p></li>
            </ul>
          </div>
        </section>
        <section className='about-me' id='About'>
          <div className='about__container'>
            <p><a href="https://github.com/Kaun-GH" target="_blank">My GitHub</a></p>
            <p>E-mail: SukaruBruh@gmail.com</p>
          </div>
        </section>
      </div>
    </>
  )
}

export default App