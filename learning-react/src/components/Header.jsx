import { useState } from 'react'

import Navigation from './Navigation.jsx'

import logo from '../images/logo.svg'
import header from '../styles/header.module.css'
import nav from '../styles/navigation.module.css'

function Header() {

    const [buttonState, setButtonState] = useState(false);
    const [buttonStyle, setButtonStyle] = useState(header.hamburger);
    const [navStyle, setNavStyle] = useState(nav.navigation);

    return (
        <>
            <div className={header.div}>
                <figure className={header.logo}>
                    <img src={logo} alt="Logo image" width='48' height='48' />
                </figure>
                <span className={header.title}>Jorge Gabriel Mena Santes</span>
                <button className={buttonStyle} onClick={() => {
                    if (buttonState) {
                        setButtonState(false);
                        setButtonStyle(header.hamburger);
                        setNavStyle(nav.navigation);
                    } else {
                        setButtonState(true);
                        setButtonStyle(header.hamburgerShow);
                        setNavStyle(nav.navigationShow);
                    }
                }}></button>
            </div>
            <Navigation style={navStyle} />
        </>
    )
}

export default Header