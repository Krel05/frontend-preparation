import { BrowserRouter, Routes, Route, Link } from 'react-router';
import Home from './Home.jsx';

function Navigation(style) {
    return (
        <BrowserRouter>
            <nav className={style.style}>
                <Link className={style.link} to='/'>Home</Link>
                <Link to='https://krel05.github.io/wdd231/chamber/index.html'>Chamber Project</Link>
                <Link to='https://krel05.github.io/wdd231/project/index.html'>Recipe Catalog Project</Link>
            </nav>

            <Routes>
                <Route path='/' element={<Home />}></Route>
            </Routes>
        </BrowserRouter>
    );
}

export default Navigation