import React from 'react';
import Title from '../UI/Title';
import Button from '../UI/Button'; 

const StrategicCollaborationSection = () => {
    // इमेजेस public/assets/images मध्ये ठेवा
    const isroLogo = '/assets/images/isro-logo.png'; // ISRO लोगोचा पाथ 
    const oemLogo = '/assets/images/oem-logo.png';   // OEM लोगोचा पाथ 

    // 🎨 कार्ड स्टाइल डिझाइन प्रॉपर्टीनुसार अपडेट (236px x 236px, Black BG, 1px solid #4E4E4E border)
    const cardStyle = {
        width: '236px',
        height: '236px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#000000', // Pure Black
        borderRadius: '9px',
        padding: '1.5rem',
        border: '1px solid #4E4E4E', // 1px solid #4E4E4E border
        // Removed unnecessary boxShadow
    };

    return (
        <section className="collaboration-section py-5 my-0" style={{ backgroundColor: '#000000', color: 'white' }}>
            <div className="container">
                {/* 🎯 TITLE FIX: Font-size (40px) and Line-height (100%) applied via inline styles 
                  (Assuming Title component accepts style or className to override defaults)
                  The Title component needs to be updated to accept custom styles for the h2/h1 and p tags.
                  For this example, I will pass the styling via the `Title` component's structure.
                */}
                <div className="text-center mb-5">
                    {/* H2 - Strategic Collaborations (40px, 600 weight, 100% line-height) */}
                    <h2 
                        className="text-light mb-4" 
                        style={{ 
                            fontFamily: 'Poppins, sans-serif',
                            fontWeight: '600', 
                            fontSize: '40px', 
                            lineHeight: '100%',
                        }}
                    >
                        Strategic Collaborations
                    </h2>
                    {/* P - Subtext (24px, 400 weight, 100% line-height, max-width 742px) */}
                    <p 
                        className="lead mx-auto" 
                        style={{ 
                            fontFamily: 'Poppins, sans-serif',
                            fontWeight: '400', 
                            fontSize: '24px', 
                            lineHeight: '100%',
                            maxWidth: '742px' // Width constraint
                        }}
                    >
                        Strategic partnerships advancing India's space frontier through collaboration with ISRO and leading global aerospace OEMs.
                    </p>
                </div>

                <div className="row justify-content-center mb-5">
                    {/* ISRO Logo Card - Adjusted to use cardStyle */}
                    <div className="col-lg-3 col-md-4 col-sm-6 d-flex justify-content-center mb-4">
                        <div style={cardStyle}>
                            <img 
                                src={isroLogo} 
                                alt="ISRO Collaboration" 
                                style={{ 
                                    maxHeight: '121.98px', // Image height constraint
                                    maxWidth: '184.64px', // Image width constraint
                                    width: 'auto', 
                                    filter: 'grayscale(0%) brightness(1.2)' 
                                }}
                                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/185x122/000000/F0F0F0?text=ISRO" }}
                            />
                        </div>
                    </div>
                    {/* OEM Logo Card - Adjusted to use cardStyle */}
                    <div className="col-lg-3 col-md-4 col-sm-6 d-flex justify-content-center mb-4">
                        <div style={cardStyle}>
                            <img 
                                src={oemLogo} 
                                alt="Global OEM Partner" 
                                style={{ 
                                    maxHeight: '121.98px', // Image height constraint
                                    maxWidth: '184.64px', // Image width constraint
                                    width: 'auto', 
                                    filter: 'grayscale(0%) brightness(1.2)' 
                                }}
                                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/185x122/000000/F0F0F0?text=OEM" }}
                            />
                        </div>
                    </div>
                </div>

                <div className="text-center">
                    <Button to="/collaboration" variant="outline-light" size="md">
                        View All Partnerships
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default StrategicCollaborationSection;
// // src/components/Sections/StrategicCollaborationSection.jsx

// import React from 'react';
// import Title from '../UI/Title';
// import Button from '../UI/Button'; 

// const StrategicCollaborationSection = () => {
//     // इमेजेस public/assets/images मध्ये ठेवा
//     const isroLogo = '/assets/images/isro-logo.png'; // ISRO लोगोचा पाथ 
//     const oemLogo = '/assets/images/oem-logo.png';   // OEM लोगोचा पाथ 

//     const cardStyle = {
//         minHeight: '100px',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         backgroundColor: '#1a1a1a', // Expertise Card सारखा बॅकग्राउंड
//         borderRadius: '0.5rem',
//         padding: '1.5rem',
//         border: '1px solid rgba(255, 255, 255, 0.1)',
//         boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
//     };

//     return (
//         <section className="collaboration-section py-5 my-0" style={{ backgroundColor: '#000000', color: 'white' }}>
//             <div className="container">
//                 <Title 
//                     text="Strategic Collaborations" 
//                     subtext="Driving innovation across India and global frontiers through collaboration with ISRO and leading global aerospace OEMs." 
//                     className="mb-5"
//                 />
                
//                 <div className="row justify-content-center mb-5">
//                     {/* ISRO Logo */}
//                     <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
//                         <div style={cardStyle}>
//                             <img 
//                                 src={isroLogo} 
//                                 alt="ISRO Collaboration" 
//                                 style={{ maxHeight: '60px', width: 'auto', filter: 'grayscale(0%) brightness(1.2)' }}
//                                 onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150x60/1a1a1a/F0F0F0?text=ISRO" }}
//                             />
//                         </div>
//                     </div>
//                     {/* OEM Logo */}
//                     <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
//                         <div style={cardStyle}>
//                             <img 
//                                 src={oemLogo} 
//                                 alt="Global OEM Partner" 
//                                 style={{ maxHeight: '60px', width: 'auto', filter: 'grayscale(0%) brightness(1.2)' }}
//                                 onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150x60/1a1a1a/F0F0F0?text=OEM" }}
//                             />
//                         </div>
//                     </div>
//                 </div>

//                 <div className="text-center">
//                     <Button to="/collaboration" variant="outline-light" size="md">
//                         View All Partnerships
//                     </Button>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default StrategicCollaborationSection;