import React from 'react';

const GoogleMap = () => {
  return (
    <div className="map-container" style={{ width: '100%', height: '450px' }}>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3035.092683832784!2d75.08279397376182!3d12.321731687937104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba47d0a2ec2667b%3A0x1c183f97d1fec866!2sSthapathi%20Architect&#39;s%20%26%20Builders%20KHD!5e1!3m2!1sen!2sin!4v1750939736721!5m2!1sen!2sin"
        width="100%"
        height="450px"
        style={{ border: 0,}}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Sthapathi Architects Location"
      ></iframe>
    </div>
  );
};

export default GoogleMap;
