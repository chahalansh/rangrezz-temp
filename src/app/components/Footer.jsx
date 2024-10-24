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
                </div>
                <div className="flex justify-center gap-4 text-white text-sm">
                    <p>Privacy Policy</p>
                    <p>Terms of Service</p>
                </div>
            </div>
        </footer>
    );
}
