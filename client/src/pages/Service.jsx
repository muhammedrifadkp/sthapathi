import React from 'react';
import '../assets/styles/service.css';
import Image1 from '../assets/images/project/interior.jpg'; // Update with your image path
import Image2 from '../assets/images/project/project7.png'; // Update with your image path
import Image3 from '../assets/images/service/vasthushasthra.webp'; // Update with your image path


const Design = () => {
  return (
    <section className="background-section bg1">
      <div className="section-overlay ">
        <div className="section-box">
          <div className="section-image" data-aos="zoom-in">
            <img src={Image2} alt="Center Visual" />
          </div>
          <div className="section-text" data-aos="fade-up">
            <h3>Full Construction Contracts</h3>
            <p>
              Our full construction contracts service encompasses the entire building process, from initial planning and design to completion. We manage every aspect of the project, including: <br />
              - <b>Project Planning:</b> Developing a comprehensive project plan, including timelines, budgets, and resource allocation. <br />
              - <b>Site Preparation:</b> Preparing the construction site, including excavation, grading, and environmental protection. <br />
              - <b>Material Specification:</b> Specifying high-quality materials for every aspect of the construction, ensuring durability and sustainability. <br />
              - <b>Construction:</b> Building the structure, installing electrical, plumbing, and HVAC systems, and completing finishes. <br />
              - <b>Quality Control:</b> Ensuring that all work meets the highest standards of quality, safety, and regulatory compliance. <br />
              - <b>Project Management:</b> Coordinating with subcontractors, suppliers, and stakeholders to ensure timely completion and budget adherence.

            </p>



          </div>
        </div>
      </div>
    </section>
  );
};

export default Design;




export const Interior = () => {
  return (
    <section className="background-section bg2">
      <div className="section-overlay ">
        <div className="section-box">
          <div className="section-image" data-aos="zoom-in">
            <img src={Image1} alt="Center Visual" />
          </div>
          <div className="section-text" data-aos="fade-up">
            <h3>Design and Build Interior Design</h3>
            <p>
              Our design and build interior design service combines creativity with functionality to create beautiful and functional spaces. Our team of experts will:
            </p>
            <p>
              <b> - Understand Your Needs:</b> Collaborate with you to understand your lifestyle, preferences, and requirements. <br />
              <b> - Design Concept:</b> Develop a design concept that reflects your style and meets your needs. <br />
              <b> - Space Planning:</b> Create a functional and efficient layout that maximizes space and flow. <br />
              <b>- Material Selection:</b> Select materials, finishes, and furniture that fit your budget and aesthetic. <br />
              <b> - Implementation:</b> Oversee the construction and installation of the design, ensuring that every detail is executed perfectly. <br />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};



export const Vasthushasthra = () => {
  return (
    <section className="background-section bg3">
      <div className="section-overlay ">
        <div className="section-box">
          <div className="section-image" data-aos="zoom-in">
            <img src={Image3} alt="Center Visual" />
          </div>
          <div className="section-text" data-aos="fade-up">
            <h3>   Vastu Consultancy</h3>
            <p>
Our Vastu consultancy service provides expert guidance on the ancient Indian science of Vastu Shastra. Our consultants will:
            </p>
            <p>
             <b> - Assess the Site:</b> Evaluate the site and building design to identify potential Vastu issues. <br />
              <b>- Provide Recommendations:</b> Offer personalized recommendations to improve the energy and harmony of the space. <br />
             <b> - Design Alignment:</b> Align the building design with Vastu principles to enhance the occupants' well-being and prosperity. <br />
            <b>  - Remedial Measures:</b> Suggest remedial measures to mitigate any Vastu-related issues in existing buildings. <br />



            </p>

          </div>
        </div>
      </div>

    </section>
  );
};


export const Waterproofing = () => {
  return (
    <section className="background-section bg5">
      <div className="section-overlay ">
        <div className="section-box">
          <div className="section-image" data-aos="zoom-in">
            {/* <img src={Image3} alt="Center Visual" /> */}
          </div>
          <div className="section-text" data-aos="fade-up">
            <h3>Aqua Fix Waterproofing Solutions</h3>
            <p>
Our waterproofing solutions service protects your building from water damage, ensuring durability and safety. We offer:
            </p>
                       <p>
<b>- Leak Detection:</b> Identify and diagnose leaks and water damage in buildings. <br />
<b>- Waterproofing Systems:</b> Design and install effective waterproofing systems, including membranes, coatings, and sealants. <br />
<b>- Roof Waterproofing:</b> Apply waterproofing treatments to roofs, including terraces, balconies, and other exposed areas. <br />
<b>- Basement Waterproofing:</b> Protect basements from water ingress and damage. <br />
            </p>

          </div>
        </div>
      </div>

    </section>
  );
};



export const FloorCoatings = () => {
  return (
    <section className="background-section bg4">
      <div className="section-overlay ">
        <div className="section-box">
          <div className="section-image" data-aos="zoom-in">
            {/* <img src={Image3} alt="Center Visual" /> */}
          </div>
          <div className="section-text" data-aos="fade-up">
            <h3> Floor Coatings</h3>
            <p>
Our floor coatings service enhances the appearance and longevity of your floors. We offer:
            </p>
            <p>
             <b> - Epoxy Coatings:</b> Apply durable epoxy coatings to protect floors from wear and tear. <br />
              <b>- Polyurethane Coatings:</b> Apply polyurethane coatings to provide a glossy finish and protect floors from scratches and stains. <br />
              <b>- Decorative Coatings:</b> Offer decorative coating options, including metallic, flake, and quartz finishes. <br />
             <b> - Floor Restoration: </b>Restore and refurbish existing floors to their original condition.
            </p>

          </div>
        </div>
      </div>

    </section>
  )
};





