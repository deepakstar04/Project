import React from 'react';
import {Container, Logo, LogoutBtn} from '../index';
import {Link } from 'react-router-dom';
import {useSelector} from 'react-redux';
import {useNavigate} from 'react-router-dom';


function Header () {
    const authStatus = useSelector((state) => state.auth.status
    )
    const navigate = useNavigate();

    const navItems = [
        {name: 'Home', path: '/', active: true },
        {name: 'Login', path: '/login', active: !authStatus },
        {name: 'Signup', path: '/signup', active: !authStatus },
        {name: 'All Posts', path: '/all-posts', active: authStatus },
        {name: 'Add Post', path: '/add-post', active: authStatus },
    ];

    return (
        <header className="p-4 bg-blue-600 text-white flex justify-between items-center">
           <Container>
            
            <nav className='flex '>
                <div className='mr-4' >
                   <Link to = '/' >
                      <Logo  width="100px" />
                  </Link>
                </div>
            
                <ul className='flex space-x-4'>
                    {navItems.map((item) => item.active ? (
                        <li key={item.name}>
                            <button 
                            onClick={() => navigate(item.path)}
                            className='inline px-6 py-2 duration-200 hover:bg-blue-800 rounded-4xl'
                            >
                             {item.name}
                            </button>
                        </li>
                        ): null
                    )}
                    {authStatus && (
                        <li>
                            <LogoutBtn />
                        </li>
                    )}
                </ul>
            </nav>
           </Container>
        </header>
    )
}

export default Header;