import React from 'react';
import ProgramCardGrid from '../../components/Sections/ProgramCardGrid';
import Button from '../../components/UI/Button';
import Title from '../../components/UI/Title';

const HeroSection = () => {
    // Background image URL should be placed in public/assets/images (e.g., vyom-hero-bg.jpg)
    const heroBgUrl = '/assets/images/vyom-hero-bg.jpg'; 
    
    // NOTE: Hero section's background is the image itself, so it won't be Pure Black.
    // The rest of the page sections will be set to Pure Black.

    const heroStyle = {
        minHeight: '100vh',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        paddingTop: '6rem', 
        paddingBottom: '6rem',
        // Using a single background property for image, no-repeat, center, cover
        background: `url(${heroBgUrl}) no-repeat center center / cover`,
        filter: 'grayscale(30%)', 
    };
    
    // Overlay for better text contrast
    const overlayStyle = {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)', 
        zIndex: 1,
    };

    return (
        <section 
            className="text-center text-light d-flex align-items-center"
            style={heroStyle}
        >
            <div style={overlayStyle}></div> 
            <div className="container position-relative" style={{ zIndex: 2 }}>
                <h1 className="display-2 fw-bolder mb-4" style={{ textShadow: '0 0 10px rgba(31, 31, 31, 0.9)' }}>
                    Pioneering India's<br/>Integrated Space <br/>Ecosystem
                </h1>
                <p className="lead mb-5 mx-auto text-light" style={{ maxWidth: '700px' }}>
                    Empowering national missions and advancing global collaborations through innovation and commitment to excellence.
                </p>
                {/* Changed Button variant to match the reference design */}
                <Button to="/programs" variant="outline-light" size="md"> 
                    Explore Our Programs
                </Button>
            </div>
        </section>
    );
};

const AboutUsSection = () => {
    
    const launchVehicleImage = '/assets/images/launch-vehicle.png';  
    const sectionStyle = {
        backgroundColor: '#000000', 
        color: 'white', 
       
        position: 'relative', 
        zIndex: 1, 
    };

    const diagonalEffectDivStyle = {
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '100px', 
        backgroundColor: '#000000', 
        transform: 'skewY(-2deg)', 
        transformOrigin: 'bottom right',
        zIndex: -1, 
    };
   return (
        <section 
            className="about-us-section py-5 my-0" 
            style={sectionStyle} 
        >
            <div className="container" style={{ position: 'relative', zIndex: 2 }}> 
                <div className="row align-items-center">
                    {/* Image Column */}
                    <div className="col-lg-6 mb-4 mb-lg-0">
                       <div style={{
                           
                           height: 'auto', // Auto height
                           maxHeight: '450px', 
                           display: 'flex',
                           alignItems: 'center', // Vertical center
                           justifyContent: 'center', // Horizontal center
                           overflow: 'hidden', 
                        //    boxShadow: '0 10px 30px rgba(0, 255, 255, 0.4)', 
                           borderRadius: '0.3rem', // rounded-3 
                           background: '#000000' 
                       }}> 
                             <img 
                                 src={launchVehicleImage} 
                                 alt="Vyomspace Launch Vehicle" 
                                 className="img-fluid" 
                                 style={{ 
                                     objectFit: 'contain', 
                                     maxHeight: '400px', 
                                     width: '100%', 
                                     filter: 'brightness(1.3)', 
                                 }}
                                 onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400/0A0A1F/F0F0F0?text=Launch+Vehicle" }}
                             />
                        </div>
                    </div>
                    
                    {/* Text Column */}
                    <div className="col-lg-6 ps-lg-5">
                        <h2 className="display-6 fw-bold mb-4 text-light">About Vyom Space</h2>
                        <p className="lead text-white-50">
                            Vyom Space is an Indian aerospace company dedicated to delivering end-to-end space solutions, from high-performance rocket engines and launch vehicles to custom satellite systems. 
                        </p>
                        <p className="text-white-50 mb-4">
                            We are building India's first integrated space ecosystem, fostering innovation, and driving global collaboration to achieve the next frontier in space exploration.
                        </p>
                        <Button to="/about" variant="outline-light" size="md">
                            Learn More About Us
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};


const KeyExpertiseSection = () => {
    const expertise = [
        { title: "Rocket Design", description: "Advanced liquid and solid-fuel vehicle engineering." },
        { title: "Satellite Development", description: "Custom platforms for communication, imaging, and payloads." },
        { title: "R&D Excellence", description: "Cutting-edge research in aerospace propulsion and materials." },
        { title: "Manufacturing", description: "State-of-the-art production facilities and quality control." },
        { title: "Program Management", description: "Mission-critical project delivery and systems integration." },
        { title: "Collaboration", description: "Strategic partnerships with ISRO & global OEMs." },
    ];

    const cardStyle = {
        backgroundColor: '#1a1a1a', // Slightly lighter than black for contrast
        border: '1px solid rgba(255, 255, 255, 0.1)',
        transition: 'background-color 0.3s ease',
        cursor: 'default',
    };

    return (
        <section 
            className="key-expertise-section py-5 my-0" // Removed my-5
            style={{ backgroundColor: '#000000' }} // *** FIX: Set to Pure Black BG ***
        >
            <div className="container">
                <Title 
                    text="Key Expertise" 
                    subtext="Driving innovation across all aspects of space technology." 
                    className="mb-5"
                />
                <div className="row justify-content-center">
                    {expertise.map((item, index) => (
                        <div key={index} className="col-lg-4 col-md-6 mb-4">
                            <div className="p-4 rounded-3 h-100" style={cardStyle}>
                                <h4 className="text-light fw-bold fs-5 mb-2">{item.title}</h4>
                                <p className="text-secondary small">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};


const Home = () => {
    return (
        // *** Optional: If you have a main wrapper element, set the BG there for the whole page. ***
        <div style={{ backgroundColor: '#000000', minHeight: '100vh' }}>
            {/* 1. Hero Section (First Fold) - Has its own BG image */}
            <HeroSection />

            {/* 2. About Us Section - Now has Pure Black BG */}
            <AboutUsSection />
            
            {/* 3. Our Programs Section - This component also needs to be checked for Pure Black BG */}
            {/* If ProgramCardGrid doesn't have a background set, it will inherit from the main div. */}
            <ProgramCardGrid />

            {/* 4. Key Expertise Section - Now has Pure Black BG */}
            <KeyExpertiseSection />

            {/* Note: Footer is already included in Layout component */}
        </div>
    );
};

export default Home;

// import React from 'react';
// import ProgramCardGrid from '../../components/Sections/ProgramCardGrid';
// import Button from '../../components/UI/Button';
// import Title from '../../components/UI/Title';

// const HeroSection = () => {
//     // Background image URL should be placed in public/assets/images (e.g., vyom-hero-bg.jpg)
//     const heroBgUrl = '/assets/images/vyom-hero-bg.jpg'; 
//     const fallbackBg = 'linear-gradient(135deg, var(--color-background-dark) 0%, #3a0050 100%)';

//     const heroStyle = {
//         minHeight: '100vh',
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         position: 'relative',
//         paddingTop: '6rem', 
//         paddingBottom: '6rem',
//         backgroundImage: `url(${heroBgUrl})`,
//         background: `url(${heroBgUrl}) no-repeat center center / cover`,
//         // Fallback for systems that don't load the image correctly
//         filter: 'grayscale(30%)', 
//     };
    
//     // Overlay for better text contrast
//     const overlayStyle = {
//         position: 'absolute',
//         top: 0,
//         left: 0,
//         right: 0,
//         bottom: 0,
//         background: 'rgba(0, 0, 0, 0.5)', 
//         zIndex: 1,
//     };

//     return (
//         <section 
//             className="text-center text-light d-flex align-items-center"
//             style={heroStyle}
//         >
//             <div style={overlayStyle}></div> 
//             <div className="container position-relative" style={{ zIndex: 2 }}>
//                 <h1 className="display-2 fw-bolder mb-4" style={{ textShadow: '0 0 10px rgba(31, 31, 31, 0.9)' }}>
//                     Pioneering India's<br/>Integrated Space <br/>Ecosystem
//                 </h1>
//                 <p className="lead mb-5 mx-auto text-light" style={{ maxWidth: '700px' }}>
//                     Empowering national missions and advancing global collaborations through innovation and commitment to excellence.
//                 </p>
//                 <Button to="/programs"variant="outline-light" size="md">
//                     Explore Our Programs
//                 </Button>
//             </div>
//         </section>
//     );
// };

// const AboutUsSection = () => {
//     // Placeholder for Launch Vehicle image (e.g., launch-vehicle.png)
//     const launchVehicleImage = '/assets/images/launch-vehicle.png'; 

//     // Diagonal/Angular style for the image container (Clip-path)
//     const diagonalClipStyle = {
//         clipPath: 'polygon(0 0, 100% 0, 100% 90%, 0 100%)', // Right-side bottom corner is cut
//         boxShadow: '0 10px 30px rgba(0, 255, 255, 0.4)', // Cyan/Light Blue shadow for highlight
//         transition: 'transform 0.3s ease-in-out',
//         willChange: 'transform',
//     };

//     return (
//         <section className="about-us-section container py-5 my-5">
//             <div className="row align-items-center">
//                 {/* Image Column */}
//                 <div className="col-lg-6 mb-4 mb-lg-0">
//                    <div style={diagonalClipStyle}> {/* Container for Diagonal Clip */}
//                             <img 
//                                 src={launchVehicleImage} 
//                                 alt="Vyomspace Launch Vehicle" 
//                                 className="img-fluid rounded-3"
//                                 style={{ 
//                                     maxHeight: '50px', 
//                                     width: '100%', 
//                                     objectFit: 'cover', 
//                                     filter: 'brightness(1.3)', // More Highlighted
//                                     boxShadow: '0 0 25px rgba(0, 255, 255, 0.6)', // High-light shadow on image
//                                 }}
//                                 onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400/0A0A1F/F0F0F0?text=Launch+Vehicle" }}
//                             />
//                         </div>

//                 </div>
                
//                 {/* Text Column */}
//                 <div className="col-lg-6 ps-lg-5">
//                     <h2 className="display-6 fw-bold mb-4">About Vyom Space</h2>
//                     <p className="lead text-secondary">
//                         Vyom Space is an Indian aerospace company dedicated to delivering end-to-end space solutions, from high-performance rocket engines and launch vehicles to custom satellite systems. 
//                     </p>
//                     <p className="text-secondary mb-4">
//                         We are building India's first integrated space ecosystem, fostering innovation, and driving global collaboration to achieve the next frontier in space exploration.
//                     </p>
//                     <Button to="/about" variant="outline-light" size="md">
//                         Learn More About Us
//                     </Button>
//                 </div>
//             </div>
//         </section>
//     );
// };

// const KeyExpertiseSection = () => {
//     const expertise = [
//         { title: "Rocket Design", description: "Advanced liquid and solid-fuel vehicle engineering." },
//         { title: "Satellite Development", description: "Custom platforms for communication, imaging, and payloads." },
//         { title: "R&D Excellence", description: "Cutting-edge research in aerospace propulsion and materials." },
//         { title: "Manufacturing", description: "State-of-the-art production facilities and quality control." },
//         { title: "Program Management", description: "Mission-critical project delivery and systems integration." },
//         { title: "Collaboration", description: "Strategic partnerships with ISRO & global OEMs." },
//     ];

//     const cardStyle = {
//         backgroundColor: '#12121e', 
//         border: '1px solid rgba(255, 255, 255, 0.1)',
//         transition: 'background-color 0.3s ease',
//         cursor: 'default',
//     };

//     return (
//         <section className="key-expertise-section py-5 my-5" style={{ backgroundColor: '#0C0C1C' }}>
//             <div className="container">
//                 <Title 
//                     text="Key Expertise" 
//                     subtext="Driving innovation across all aspects of space technology." 
//                     className="mb-5"
//                 />
//                 <div className="row justify-content-center">
//                     {expertise.map((item, index) => (
//                         <div key={index} className="col-lg-4 col-md-6 mb-4">
//                             <div className="p-4 rounded-3 h-100" style={cardStyle}>
//                                 <h4 className="text-light fw-bold fs-5 mb-2">{item.title}</h4>
//                                 <p className="text-secondary small">{item.description}</p>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };


// const Home = () => {
//     return (
//         <>
//             {/* 1. Hero Section (First Fold) */}
//             <HeroSection />

//             {/* 2. About Us Section */}
//             <AboutUsSection />
            
//             {/* 3. Our Programs Section */}
//             <ProgramCardGrid />

//             {/* 4. Key Expertise Section */}
//             <KeyExpertiseSection />

//             {/* Note: Footer is already included in Layout component */}
//         </>
//     );
// };

// export default Home;