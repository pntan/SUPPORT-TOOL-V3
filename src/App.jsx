// src/ToolInterface.jsx
import React, { useState } from 'react';
// KHÔNG cần import ReactDOM hay $ (jQuery)
// import ReactDOM from 'react-dom'; // Loại bỏ
// import $ from 'jquery'; // Loại bỏ

import LoadSVG from "./utils/LoadSVG.jsx";

import './css/app.css';

var FEATURE_ICONS = [
    { src: LoadSVG("open"), alt: 'Icon 1', label: 'Tính Năng 1' },
    // Dữ liệu mẫu
    { src: 'path/to/icon2.png', alt: 'Icon 2', label: 'Tính Năng 2' },
    { src: 'path/to/icon3.png', alt: 'Icon 3', label: 'Tính Năng 3' },
    { src: 'path/to/icon4.png', alt: 'Icon 4', label: 'Tính Năng 4' },
];

function App(){
    const [display, setDisplay] = useState(true);
    const [theme, setTheme] = useState('light');

    return (
        <div className={`tp-container tp-main theme-${theme}`}> 
            <div className="tp-header">
                <div className="theme-mode-toggle">
                    <input 
                        type="radio" 
                        name="theme-mode" 
                        id="light-mode" 
                        checked={theme === 'light'} 
                        onChange={() => setTheme("light")}
                    />
                    
                    <input 
                        type="radio" 
                        name="theme-mode" 
                        id="dark-mode"
                        checked={theme === 'dark'}
                        onChange={() => setTheme("dark")}
                    />
                    
                    <div className={`theme-label ${theme === "light" ? "active" : ""}`}>
                        <label htmlFor="light-mode">Sáng</label>
                    </div>
                    
                    <div className={`theme-label ${theme === "dark" ? "active" : ""}`}>
                        <label htmlFor="dark-mode">Tối</label>
                    </div>

                    <div className="toggle-button" name="theme-mode"></div>
                </div>
            </div>
            <div className="tp-content">
                <div className='tp-feature-list'> 
                    {FEATURE_ICONS.map((icon, index) => (
                        <div className="tp-box" key={index}>
                            <img src={icon.src} alt={icon.alt} className="tp-icon" />
                            <p className="tp-label">{icon.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default App;