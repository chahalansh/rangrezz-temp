import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-black py-8 font-sans">
            <div className="max-w-6xl mx-auto text-center">
                <p className="text-white text-lg mb-4">
                    © {new Date().getFullYear()} Rangrezz. All rights reserved.
                </p>
                <div className="flex justify-center space-x-6 mb-4">
                    <a href="https://www.facebook.com/rangrezz.ntf/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300">
                        Facebook
                    </a>
                    <a href="https://instagram.com/rangrezz.ntf" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300">
                        Instagram
                    </a>
                </div>
                <div className="text-white text-sm">
                    <p>Privacy Policy</p>
                    <p>Terms of Service</p>
                </div>
            </div>
        </footer>
    );
}
