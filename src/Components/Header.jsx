import React from 'react';
import { NavLink } from 'react-router';

const Header = () => {

    return (
        <div>
            <NavLink to='/' >Home</NavLink>
            <NavLink to='/about' >About</NavLink>
            <NavLink to='/login' >LogIn</NavLink>
        </div>
    );
};

export default Header;