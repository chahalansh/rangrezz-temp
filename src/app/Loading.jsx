import React from 'react';
// import './Loading.css'; // Make sure to create a corresponding CSS file for styling

const Loading = () => {
    return (
        <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading...</p>
        </div>
    );
};

export default Loading;