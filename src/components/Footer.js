import React from 'react';
import '../styles.css';

export default function Footer() {

    const d = new Date();
    let year=d.getFullYear();
    return (
        <footer className="footer">
            <p className="footer-text">© {year} Moviedux. All rights reserved.</p>
        </footer>
    );
}