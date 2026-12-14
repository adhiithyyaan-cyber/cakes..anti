import React from 'react'
import {MapPinPen} from "lucide-react"

const Footer = () => {
  return (
    <footer className='mt-20 border-t border-line'>
        <div className="container-x grid md:grid-cols-2 xl:grid-cols-3 gap-6 py-12">
            <div>
                <h1>Anti</h1>
                <p>Baking happiness into every bite.
                    <br></br> Fresh ingredients, handmade with love.</p>
            </div>
            <div>
                <h4>Quick Links</h4>
                <a href="">Home</a> <br /><a href="">MEnu</a> <br /><a href="">About</a> <br /><a href="">Contact</a>
            </div>
            <div>
            <h4>Visit or Talk to Us</h4>

            <location> <MapPinPen/> 123 sweet Avenue,Bakery Town,USA</location>
            <tel>+1234567890</tel>
             <p>hello@anti.com</p>

            </div>
        </div>
    </footer>
  )
}

export default Footer