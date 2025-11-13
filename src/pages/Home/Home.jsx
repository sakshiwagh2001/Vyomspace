import React from 'react';
import ProgramCardGrid from '../../components/Sections/ProgramCardGrid';
import Button from '../../components/UI/Button';
import Title from '../../components/UI/Title';
import { Link } from 'react-router-dom';
import StrategicCollaborationSection from '../../components/Sections/StrategicCollaborationSection';
import InTheMediaSection from '../../components/Sections/InTheMediaSection';
import WorkWithUsSection from '../../components/Sections/WorkWithUsSection';
import { Icon } from '@iconify/react'; 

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
                <h1 
                    className="hero-title-main display-2 mb-4" // नवीन क्लास 'hero-title-main' ऍड केला
                    style={{ 
                        textShadow: '0 0 10px rgba(31, 31, 31, 0.9)',
                        fontWeight: '400', // Regular (400)
                    }} 
                >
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
                        <h2 
                            className="display-6 mb-4 text-light" 
                            style={{ 
                                fontWeight: '400', // Regular
                                fontSize: '40px', 
                                lineHeight: '100%',
                                fontFamily: 'Poppins, sans-serif'
                            }}
                        >
                            About Vyom Space
                        </h2>
                        <p 
                            className="text-light" // text-white-50 काढून text-light ऍड केले 
                            style={{ 
                                fontSize: '24px', 
                                fontWeight: '400', // Regular
                                lineHeight: '100%',
                                fontFamily: 'Poppins, sans-serif'
                            }}
                        >
                            Vyom Space is an Indian aerospace company working with ISRO and global partners to build rockets, capsules, and satellite systems. We’re creating India’s first integrated space ecosystem
                        </p>

                        {/* <p className="text-white-50 mb-4">
                            We are building India's first integrated space ecosystem, fostering innovation, and driving global collaboration to achieve the next frontier in space exploration.
                        </p> */}
                        <Button to="/about" variant="outline-light" size="md">
                            Learn More About Us
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- ExpertiseCard Component (Add above KeyExpertiseSection) ---
const ExpertiseCard = ({ item, index }) => {
    // Figma Properties:
    const cardBorderRadius = '10px';
    const borderColor = '#393939'; 
    const hoverBorderColor = '#F9BC3B';
    const ellipseColor = '#454545';
    const iconColor = '#F9BC3B';

    // The 'expertise-card' class in Home.scss will handle the hover effect.

    return (
        <div key={index} className="col-lg-4 col-md-6 mb-4">
            <div 
                className="expertise-card p-4 h-100" // Custom class for SCSS hover logic
                style={{
                    backgroundColor: '#1A1A1A', 
                    borderRadius: cardBorderRadius,
                    border: `1px solid ${borderColor}`,
                    padding: '13px 25px', // Figma Padding
                    // Hover effect is handled by Home.scss .expertise-card:hover
                }}
            >
                {/* 1. Icon & Ellipse Container */}
                <div 
                    className="icon-container mb-3" 
                    style={{ 
                        position: 'relative', 
                        width: '59px', 
                        height: '59px', 
                        marginBottom: '10px' // Space below icon
                    }}
                >
                    {/* Ellipse/Circle Background */}
                    <div style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        backgroundColor: ellipseColor,
                        // Inner Shadow (Simple CSS approximation)
                        boxShadow: 'inset 0 0 10px rgba(0, 0, 0, 0.4)' 
                    }}></div>

                    {/* Icon - You must replace 'YourIconComponent' with the actual icon library component */}
                    {/* Since I cannot use the exact icon component, I will use a placeholder div */}
                    <div 
                        className="d-flex align-items-center justify-content-center"
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '24px', // Icon size
                            height: '24px', // Icon size
                            color: iconColor 
                        }}
                    >
                        {/* You need to replace this div with the actual icon component (e.g., <PhRocketLaunch />) */}
                        {/* <i className={`fas fa-${item.icon}`} style={{ fontSize: '24px' }}></i>
                         */}
                         <Icon icon={item.icon} width="24" height="24" />
                    </div>
                </div>

                {/* 2. Text Content */}
                <h4 
                    className="text-light fs-5 mb-2" 
                    style={{ 
                        fontWeight: '600', // Semibold
                        fontSize: '24px' // Figma Text Size
                    }}
                >
                    {item.title}
                </h4>
                <p 
                    className="text-secondary small" 
                    style={{ fontSize: '16px' }} // Figma Description Size
                >
                    {item.description}
                </p>
            </div>
        </div>
    );
};


const KeyExpertiseSection = () => {
    // 1. Icon Data Added here. (Use font-awesome or react-icons)
    const expertise = [
        { title: "Rocket Design", icon: "ph:rocket-launch", description: "End-to-end launch vehicle engineering" },
        { title: "Satellite Development", icon: "material-symbols:satellite-alt", description: "Custom satellite platforms and payloads" },
        { title: "R&D Excellence", icon: "fluent:developer-board-16-regular", description: "Cutting-edge aerospace research" },
        { title: "Manufacturing", icon: "fluent-mdl2:repair", description: "State-of-the-art production facilities" },
        { title: "Program Management", icon: "carbon:cloud-service-management", description: "Mission-critical project delivery" },
        { title: "Collaboration", icon: "radix-icons:people", description: "Strategic partnerships with ISRO & OEMs" },
    ];
    
    // ... (removed cardStyle since it's now handled by the custom component/SCSS)

    return (
        <section 
            className="key-expertise-section pt-5 pb-5" 
            style={{ 
                backgroundColor: '#000000', 
                // *** FIX: Remove extra space by adjusting padding or margin here if needed, 
                // assuming pt-5 pb-5 (3rem/48px) is the desired spacing.
            }} 
        >
            {/* ... Title component ... */}
            <div className="container">
                <Title 
                    text="Key Expertise" 
                    subtext="Driving innovation across all aspects of space technology." 
                    className="mb-5"
                />
                <div className="row justify-content-center">
                    {expertise.map((item, index) => (
                        <ExpertiseCard key={index} item={item} index={index} /> // Use the new component
                    ))}
                </div>
                {/* Link "View More Program" is above Key Expertise title in your Figma screenshot */}
                 {/* <div className="text-center mb-5 mt-0 pt-0">
                    <Link to="/programs" className="text-decoration-none">
                        <span 
                            className="text-gradient" 
                            style={{ 
                                fontWeight: '400', 
                                fontSize: '14px', 
                                lineHeight: '100%',
                               
                            }}
                        >
                            View More Program
                        </span>
                    </Link>
                </div> */}
            </div>
        </section>
    );
};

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
//         backgroundColor: '#1a1a1a', // Slightly lighter than black for contrast
//         border: '1px solid rgba(255, 255, 255, 0.1)',
//         transition: 'background-color 0.3s ease',
//         cursor: 'default',
//     };

//     return (
//         <section 
//             className="key-expertise-section py-5 my-0" // Removed my-5
//             style={{ backgroundColor: '#000000' }} // *** FIX: Set to Pure Black BG ***
//         >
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

            <StrategicCollaborationSection/>

            <InTheMediaSection/>
            <WorkWithUsSection/>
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