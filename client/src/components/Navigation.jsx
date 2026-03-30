import React from 'react'
import '../App.css'
import '../css/Navigation.css'

const Navigation = () => {
    return (
        <nav>
            <ul>
                <li><h1>Build Your PC 😆 🖥️</h1></li>
            </ul>

            <ul>
                <li><a href='/createpc' role='button'>Create</a></li>
                <li><a href='/custompcs' role='button'>Home</a></li>
            </ul>
            
        </nav>
    )
}

export default Navigation