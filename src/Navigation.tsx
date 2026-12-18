import { useState } from "react";
export function NavigationApp() {

  const [active, setActive] = useState(false);
  return (
    <>
      <aside>
        <menu>
          <button aria-expanded={active}
            aria-controls="main-navigation" className='nav-wrapper' onClick={() => { setActive(!active) }}>{active ? 'Close' : 'Open'}</button>
          <nav
            id="main-navigation"
            className={active ? 'open' : 'close'}
          >
            <div className='overlay'></div>
            <ul>
              <li><a href="#Home">HOME</a></li>
              <li><a href="#News">NEWS</a></li>
              <li><a href="#Data">DATA</a></li>
              <li><a href="#Others">OTHERS</a></li>
              <li><a href="#About">CONTACT ME</a></li>
            </ul>
          </nav>
        </menu>
      </aside>
    </>
  )
}