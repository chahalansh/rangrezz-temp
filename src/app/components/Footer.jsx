import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-black border border-s-0 border-r-0 border-b-0 border-t-yellow-400 shadow-md shadow-yellow-400 h-[30vh] py-8 font-sans">
            <div className="max-w-6xl mx-auto text-center">
                <p className="text-white text-lg mb-4">
                    © {new Date().getFullYear()} Rangrezz. All rights reserved.
                </p>
                <div className="flex justify-center space-x-6 mb-4">
                    <a href="https://instagram.com/rangrezz.ntf" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300">
                        <img src='/icons/black-instagram-icon.svg' className="w-8 pt-2 invert hover:-translate-y-2 transition duration-100" alt="Instagram" />
                    </a>
                    <a href="https://www.facebook.com/rangrezz.ntf/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300">
                        <img src='/icons/icons8-facebook.svg' className="w-12 invert hover:-translate-y-2 transition duration-100" alt="Instagram" />
                    </a>
                    <a href="https://www.x.com/rangrezz_ntf/" target="_blank" rel="noopener noreferrer" className="pt-2 text-white hover:text-gray-300">
                        <img src='/icons/x.png' className="w-[35px] invert hover:-translate-y-2 transition duration-100" alt="Instagram" />
                    </a>
                </div>
                <div className="flex justify-center gap-4 text-white text-sm">
                    <a href='https://www.termsfeed.com/live/857c4a2c-d01f-4a7e-b7e1-66542903fb64' target='_blank' rel='noopener noreferrer'>
                        <p>Privacy Policy</p>
                    </a>
                    <a href='https://www.termsfeed.com/live/c6b3906f-202d-4f7e-ba0f-c0b74b85b36c' target='_blank' rel='noopener noreferrer'>
                    <p>Terms of Service</p>
                    </a>
                </div>
            </div>
        </footer>
    );
}
