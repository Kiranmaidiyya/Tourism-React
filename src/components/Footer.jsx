import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-8 mt-auto">
            <div className="container mx-auto px-6 text-center">
                <h3 className="text-xl font-bold mb-4">DREAM TRAVEL</h3>
                <p className="text-gray-400 mb-4">
                    Explore the world with us. Your adventure starts here.
                </p>
                <div className="border-t border-gray-800 pt-6 mt-6">
                    <p className="text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} Dream Travel. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
