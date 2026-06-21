    import React from 'react';
    import '../assets/styles/chatbox.css';
    import chatbox from '../assets/images/chatbox.png'

    const WhatsAppButton = () => {
    const phoneNumber = '919526652240'; // Replace with your WhatsApp number (with country code)
    const message = 'Hello! I would like to know more about your services.';

    const handleClick = () => {
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    return (
        <div className="whatsapp-container">
        <button className="whatsapp-button" onClick={handleClick}>
            <img src={chatbox} alt="WhatsApp" />
        </button>
        </div>
    );
    };

    export default WhatsAppButton;
