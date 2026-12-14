import React from 'react'

const Header = () =>{
    return(
        <header>
            <nav className='container-x flex justify-between items-center py-4'>
                <h1 className='font-script text-5xl text-primary'>anti</h1>
                <ul className='flex gap-6'>
                    <li><a className='font-medium hover:text-primary' href="">home</a></li>
                    <li><a className='font-medium hover:text-primary' href="">menu</a></li>
                    <li><a className='font-medium hover:text-primary' href="">Contact </a></li>
                    <li><a className='font-medium hover:text-primary' href="">about</a></li>
                    <li><a className='font-medium hover:text-primary' href="">home</a></li>
                </ul>
 
                <button className='rounded-full bg-primary px-6 py-2 text-white text-sm font-semibold hover:bg-primary-dark '> Login</button>
            </nav>
        </header>
    )
}

export default Header