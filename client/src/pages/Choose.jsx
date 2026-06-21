import React from 'react';
import '../assets/styles/choose.css';
import { FaTools, FaShieldAlt, FaClock, FaCogs, FaUsers, FaCheckCircle, FaHandshake, FaHome,  } from 'react-icons/fa';
import { PiVirtualRealityThin } from "react-icons/pi";



const reasons = [
    { icon: <FaUsers />, title: 'Expert Team', desc: 'Creative Engineers, Architects, and Vasthu Consultants for strong construction.' },
    { icon: <FaCheckCircle />, title: 'ISO Standards', desc: 'We follow ISO procedures in MS/ITP for every project.' },
    { icon: <FaShieldAlt />, title: 'Full-time Supervision', desc: 'Dedicated supervision ensures quality at every stage.' },
    { icon: <FaTools />, title: 'Material Quality', desc: 'Branded materials and certified components only used.' },
    { icon: <FaCogs />, title: 'Turnkey Delivery', desc: 'We handle the entire project from ground to key handover.' },
    { icon: <FaClock />, title: 'Timely Completion', desc: 'Projects delivered on time with defect liability guarantee.' },
    { icon: <FaHandshake />, title: 'Trustability', desc: 'We build trust with transparency, quality, and commitment to our clients.' },
    { icon: <PiVirtualRealityThin />, title: 'Virtual Reality', desc: 'we provide virtual reality facility to our customer.' },

    //   { icon: <FaWrench />, title: 'One Year Defect Liability', desc: 'We offer a one-year warranty period to address any construction issues.' }, // ✅ Added
    {
        icon: <FaHome />,
        title: 'Ready to Occupy',
        desc: 'We undertake complete construction — just move in once we finish!',
    },
];

const ChooseUs = () => {
    return (
        <section className="why-choose-modern">
            <h2 className="section-title">Why Should You Choose Us?</h2>
            <div className="cards-grid">
                {reasons.map((reason, index) => (
                    <div className="card-item" key={index}>
                        <div className="icon">{reason.icon}</div>
                        <h3>{reason.title}</h3>
                        <p>{reason.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ChooseUs;
