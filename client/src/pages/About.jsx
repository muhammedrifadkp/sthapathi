import React from 'react';
import '../assets/styles/about.css';
import about from '../assets/images/about.png'; // main image
import aboutimg from '../assets/images/aboutimg.png'; // new last image (add your image)

const About = () => {
  return (
    <section className="welcome">

      <div className="welcome-image">
        <img className="welcome-img" src={about} height={500} alt="Construction view" />
      </div>

      <div className="welcome-content">
                <h1 className='about-titles'>Managing Director</h1>

        <br /><br />
          <div className="about-bullets">
            <h6>Myself <b>Vipindas Kanhangad,</b></h6>
            <p>
              I proudly serve as the proprietor of Sthapathi. I was born and brought up in an <b>artistic and musically inclined family</b> in Kanhangad, as the second of four sons to my parents – <b>Mr. P.V. Vijayan Achary,</b> a respected Vasthu consultant, and <b>Sreevally,</b> a dedicated homemaker.
            </p>
            <p>
              My journey in architecture began at the age of 14, assisting my father with his Vasthu consultancy work. From an early age, I was deeply involved in <b>drawing house plans</b>, and my love for <b>painting and sculpting</b> naturally led me toward architectural design and construction. For me, <b>every project is a canvas</b>, and I approach it with the same passion and creativity as I would a painting.
            </p>
            <p>
              I am also a passionate musician — a <b>keyboardist, harmonium player, and also a  vocalist.</b>
            </p>
            <p>
              My interest in <b>different languages</b> helps me connect with clients from various cultures and regions. Besides <b>Malayalam</b>, my mother tongue, I speak <b>English, Hindi, Arabic, Tamil, and Kannada.</b>
            </p>
          </div>
 </div>
  {/* <section className="academics-section"> */}
      {/* <h2 className="section-title">Academics & Technical Skills</h2> */}

      {/* <p>
        I began my schooling at <strong>GHSS Kanhangad South</strong> and later continued my secondary education at <strong>Durga Higher Secondary School</strong>. 
        I completed my <strong>Plus Two in Science</strong> from <strong>Chayoth GHSS</strong>, which helped build a strong foundation in analytical thinking and technical understanding.
      </p> */}

      {/* <p>
        To pursue my passion for construction and design, I earned a <strong>Diploma in Civil Engineering</strong> and a <strong>Diploma in Interior Designing</strong> from 
        <strong> Swami Nithyananda Polytechnic College</strong>. This formal education allowed me to deepen my practical knowledge and bring precision and creativity into my work.
      </p> */}

      {/* <p>
        In addition to academic qualifications, I have also developed strong <strong>technical software skills</strong>, including:
      </p> */}

      {/* <ul className="skills-list">
        <li><span className="dot">•</span> <strong>AutoCAD</strong> - for precise 2D drafting and design</li>
        <li><span className="dot">•</span> <strong>Revit Architecture</strong> - for advanced 3D BIM modeling and visualization</li>
        <li><span className="dot">•</span> <strong>Google SketchUp</strong> - for fast and flexible 3D conceptual designs</li>
        <li><span className="dot">•</span> <strong>Lumion</strong> - for photorealistic rendering and walkthrough animations</li>
      </ul> */}
    {/* </section> */}

        {/* Last image at bottom (e.g., signature or profile) */}
        {/* <div className="about-signature">
          <img src={aboutimg} alt="Signature" height={600} width={990}/>
        </div> */}
  
    </section>
  );
};

export default About;
