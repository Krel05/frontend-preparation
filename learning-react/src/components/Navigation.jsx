import { BrowserRouter, Routes, Route, Link } from 'react-router';
import Home from './Home.jsx';

function Navigation(style) {
    return (
        <BrowserRouter>
            <nav className={style.style}>
                <Link to='/'>Home</Link>
            </nav>

            <Routes>
                <Route path='/' element={<Home />}></Route>
            </Routes>
        </BrowserRouter>
    );
}

export default Navigation