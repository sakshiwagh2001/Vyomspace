import React from 'react';
import Title from '../UI/Title';
import { Link } from 'react-router-dom';

// -----------------------------------------------------------
// 1. MediaCard Component (Figma Original Size + Icon)
// -----------------------------------------------------------
const MediaCard = ({ title, publication, summary, link, isLive }) => {
    // --- Figma Frame 159 Original Properties ---
    const cardWidthOriginal = '639px'; 
    const cardMinHeightOriginal = '366px'; 

    const cardStyle = {
        backgroundColor: '#000000ff', 
        border: '0.83px solid #5B5B5B', // Border color
        borderRadius: '13.31px', 
        padding: '23.29px 18.3px', // Figma Padding
        minHeight: cardMinHeightOriginal, 
        maxWidth: cardWidthOriginal, 
        width: '100%', 
        height: '100%', 
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
    };
    
    // --- Figma Title Style ---
    const titleStyle = {
        fontFamily: 'Poppins, sans-serif',
        fontWeight: '700', 
        fontSize: '19.96px', // 19.96px font size
        lineHeight: '100%', 
        marginBottom: '1rem', 
    };

    // --- Figma LIVE Badge (Frame 156) Styles ---
    const liveBadgeStyle = {
        backgroundColor: '#181717ff', 
        borderRadius: '0.83px',
        height: '46.63px',
        width: '113.95px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start', 
        paddingTop: '8.32px',
        paddingBottom: '8.32px',
        paddingLeft: '18.3px', 
        position: 'relative',
    };
    
    // --- ABP News Logo/Icon (24.64 x 40.66) ---
    const IconComponent = (
        <img
            src="/assets/images/ABP_News_logo.png" 
            alt="Media Icon"
            style={{
                width: '24.64px',
                height: '40.66px',
                marginRight: '8px', 
            }}
            onError={(e) => { 
                e.target.onerror = null; 
                e.target.style.display = 'none';
            }}
        />
    );
    
    // Summary style: Standard 16px font size with white-50 color
    const summaryStyle = {
         fontSize: '16px', 
         color: 'rgba(255, 255, 255, 0.5)', 
         flexGrow: 1, 
    };

    return (
        // col-lg-6 ensures two cards fit side-by-side on large screens
        <div className="col-lg-6 mb-4 d-flex justify-content-center"> 
            <div style={cardStyle}>
                
                {/* 1. Badge and Publication Container (Frame 158 gap: 30.78px is handled by margin-bottom on this div) */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8.32px', marginBottom: '1.5rem' }}>
                    
                    {isLive ? (
                        <div 
                            style={liveBadgeStyle} 
                            className="text-white"
                        >
                            {IconComponent} 
                            <span style={{ fontSize: '14px', fontWeight: 'bold' }}>LIVE</span>
                        </div>
                    ) : (
                        // Placeholder for the second card's logo/badge (BusinessWorld)
                         <div style={{ ...liveBadgeStyle, backgroundColor: '#333', paddingLeft: '18.3px' }}>
                            {/* {IconComponent}  */}
                            <img
            src="/assets/images/bw-main-logo.png" 
            alt="Media Icon"
            style={{
                width: '92.01px',
                height: '11.5px',
                top:'36.42px',
                left:'29.02px'
                // marginRight: '8px', 
            }}
            onError={(e) => { 
                e.target.onerror = null; 
                e.target.style.display = 'none';
            }}
        />
                             {/* <span style={{ color: 'white', fontSize: '10px' }}  >Logo</span> */}
                             
                            
                         </div>
                    )}
                    
                    {/* Publication (e.g., DD News / BusinessWorld) */}
                    <p className="text-secondary small mb-0" style={{ fontSize: '1rem', paddingTop: '0.5rem' }}>
                        {publication}
                    </p>
                </div>

                {/* 2. Title and Summary */}
                <h5 style={titleStyle} className="text-light">
                    {title}
                </h5>
                <p style={summaryStyle}>
                    {summary}
                </p>
            </div>
        </div>
    );
};

// -----------------------------------------------------------
// 2. InTheMediaSection Component 
// -----------------------------------------------------------
const InTheMediaSection = () => {
    // Only displaying the first two items for a static two-column layout
    const mediaItems = [
        {
            publication: "Vyom Space, ISRO & INSPACe Join Hands to Advance Human Spaceflight Technology",
            // publication: "DD News / Live", 
            summary: "ISRO and INSPACe have signed an MoU with Vyom Space Exploration & Services to jointly develop niche technologies focused on human and cargo spaceflight. Vyom Space, incubated under the Joint Services Innovation & Indigenisation Centre (IDS), will collaborate with ISRO on capsule development under India’s growing human spaceflight initiatives.(MoU signed on December 6, 2022)",
            link: "#",
            isLive: true,
        },
        {
            publication: "ISRO & IN-SPACe Sign MoU With Vyom Space to Develop India's First Private Space Capsules",
            // publication: "BusinessWorld",
            summary: "ISRO has signed an MoU with Gurugram-based startup Vyom Space Exploration & Services Pvt. Ltd. for its Human and Cargo Transportation Capsule Programme. Vyom Space, incubated under JSIIC, is developing a reusable capsule that can carry cargo and, in the future, astronauts. The company, led by Founder & CEO Manish Kukreti, is working with European R&D partners and plans to deliver its first prototype to ISRO within 16 months.",
            link: "#",
            isLive: false,
        },
    ];
    
    const rocketImage = '/assets/images/small-rocket-icon.png'; 

    const viewLinkStyle = {
        fontFamily: 'Poppins, sans-serif',
        fontWeight: '400', 
        fontSize: '24px', 
        lineHeight: '100%',
        color: '#F8BA3A', 
        textDecoration: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '14px', 
        justifyContent: 'center',
    };


    return (
        <section className="media-section py-5 my-0" style={{ backgroundColor: '#000000', color: 'white', position: 'relative' }}>
            <div className="container">
                <Title 
                    text="In the Media" 
                    subtext="Featured in leading publications." 
                    className="mb-5"
                />
                
                {/* Static two-card display using Bootstrap row */}
                <div 
                    className="row justify-content-center"
                >
                    {mediaItems.slice(0, 2).map((item, index) => (
                        <MediaCard key={index} {...item} />
                    ))}
                </div>

                {/* 🎯 ADDED: Scroll Indicator Circles (Placeholder for 3 circles) */}
                <div className="d-flex justify-content-center mt-4 mb-5">
                    {/* Active/Selected Circle */}
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#F8BA3A', margin: '0 5px' }}></span>
                    {/* Inactive Circles */}
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#4E4E4E', margin: '0 5px' }}></span>
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#4E4E4E', margin: '0 5px' }}></span>
                </div>


                <div className="text-center mt-5">
                    {/* View All Media Coverage Link (Styled) */}
                    <Link to="/media" style={viewLinkStyle}>
                        View All Media Coverage
                        {/* Right Arrow */}
                        <span style={{ fontSize: '24px', lineHeight: '100%' }}>&rarr;</span> 
                    </Link>
                </div>
                
                {/* Reference Rocket Icon */}
                <img 
                    src={rocketImage} 
                    alt="Rocket Icon" 
                    style={{ 
                        position: 'absolute', 
                        bottom: '0', 
                        right: '5%', 
                        width: '50px', 
                        transform: 'rotate(10deg)',
                        zIndex: 10 
                    }}
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/50x50/000000/F0F0F0?text=R" }}
                />
            </div>
        </section>
    );
};

export default InTheMediaSection;

// import React from 'react';
// import Title from '../UI/Title';
// import { Link } from 'react-router-dom'; 

// // -----------------------------------------------------------
// // 1. MediaCard Component (Figma Styles Applied)
// // -----------------------------------------------------------
// const MediaCard = ({ title, publication, summary, link, isLive }) => {
//     // --- Figma Frame 159 Properties ---
//     const cardStyle = {
//         backgroundColor: '#1a1a1a', 
//         border: '0.83px solid #5B5B5B', // 0.83px border-width, #5B5B5B color
//         borderRadius: '13.31px', 
//         padding: '23.29px 18.3px', // Top/Bottom 23.29px, Left/Right 18.3px
//         minHeight: '366px', // Approx min-height based on Figma height (366.545px)
//         maxWidth: '639px', // Approx max-width based on Figma width (639.315px)
//         position: 'relative',
//         height: '100%', // Use 100% height to ensure uniform card height in the flex container
//         display: 'flex',
//         flexDirection: 'column',
//     };
    
//     // --- Figma Title Style ---
//     const titleStyle = {
//         fontFamily: 'Poppins, sans-serif',
//         fontWeight: '700', // Bold
//         fontSize: '19.96px',
//         lineHeight: '100%', 
//         // 30.78px gap is achieved using margin after the badge/publication line
//         marginBottom: '1rem', 
//     };

//     // --- Figma LIVE Badge (Frame 156) Styles ---
//     const liveBadgeStyle = {
//         backgroundColor: '#FF0000', // Pure Red
//         borderRadius: '0.83px',
//         height: '46.63px',
//         width: '113.95px',
//         display: 'flex',
//         alignItems: 'center',
//         paddingTop: '8.32px',
//         paddingBottom: '8.32px',
//         paddingLeft: '31.61px', // Push content to the right
//         // The width and padding are designed for the logo + LIVE text
//     };
    
//     // --- ABP News Logo Placeholder ---
//     const logoPlaceholder = (
//         <div style={{ 
//             width: '24.64px', 
//             height: '40.66px', 
//             backgroundColor: 'transparent',
//             position: 'absolute',
//             left: '10.24px', // Positioned left as per Figma
//             top: '2.96px',
//             borderRadius: '0.83px',
//             zIndex: 2 // Above the red background
//         }}>
//             {/* ABP Logo Placeholder */}
//             {/* You would place <img src="/path/to/ABP_News_logo.svg" /> here */}
//         </div>
//     );
    
//     // Summary style: Standard 16px font size with white-50 color
//     const summaryStyle = {
//          fontSize: '16px', 
//          color: 'rgba(255, 255, 255, 0.5)', // text-white-50 equivalent
//          flexGrow: 1, // Ensure summary takes up available vertical space
//     };

//     return (
//         <div className="mb-4" style={{ padding: '0 10px' }}> {/* Adjusted padding for scroll container gap */}
//             <div style={cardStyle}>
                
//                 {/* 1. Badge and Publication Container (Frame 158) */}
//                 <div style={{ display: 'flex', alignItems: 'center', gap: '8.32px', marginBottom: '1.5rem' }}>
                    
//                     {isLive ? (
//                         <div 
//                             style={liveBadgeStyle} 
//                             className="text-white position-relative"
//                         >
//                             {/* Logo Placeholder (Adjust left/top positioning if needed) */}
//                             {/* {logoPlaceholder} */}
//                              <span style={{ fontSize: '14px', fontWeight: 'bold' }}>LIVE</span>
//                         </div>
//                     ) : (
//                         // Placeholder for the second card's logo/badge (BusinessWorld)
//                          <div style={{ width: '113.95px', height: '46.63px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#333' }}>
//                              {/* Business World Logo Placeholder */}
//                              <span style={{ color: 'white', fontSize: '10px' }}>Logo</span>
//                          </div>
//                     )}
                    
//                     {/* Publication (e.g., DD News / BusinessWorld) */}
//                     <p className="text-secondary small mb-0" style={{ fontSize: '1rem', paddingTop: '0.5rem' }}>
//                         {publication}
//                     </p>
//                 </div>

//                 {/* 2. Title and Summary */}
//                 <h5 style={titleStyle} className="text-light">
//                     {title}
//                 </h5>
//                 <p style={summaryStyle}>
//                     {summary}
//                 </p>
                
//                 {/* Removed Read Full Story Link as it's not in the provided screenshot */}
//             </div>
//         </div>
//     );
// };

// // -----------------------------------------------------------
// // 2. InTheMediaSection Component 
// // -----------------------------------------------------------
// const InTheMediaSection = () => {
//     // Data from the screenshot/Figma
//     const mediaItems = [
//         {
//             publication: "Vyom Space, ISRO & INSPACe Join Hands to Advance Human Spaceflight Technology",
//             summary: "ISRO and INSPACe have signed an MoU with Vyom Space Exploration & Services to jointly develop niche technologies focused on human and cargo spaceflight. Vyom Space, incubated under the Joint Services Innovation & Indigenisation Centre (IDS), will collaborate with ISRO on capsule development under India's growing human spaceflight initiatives. (MoU signed on December 6, 2022)",
//             link: "#",
//             isLive: true,
//         },
//         {
//             publication: "ISRO & IN-SPACe Sign MoU With Vyom Space to Develop India's First Private Space Capsules",
//             // publication: "BusinessWorld",
//             summary: "ISRO has signed an MoU with Gurugram-based startup Vyom Space Exploration & Services Pvt. Ltd. for its Human and Cargo Transportation Capsule Programme. Vyom Space, incubated under JSIIC, is developing a reusable capsule that can carry cargo and, in the future, astronauts. The company, led by Founder & CEO Manish Kukreti, is working with European R&D partners and plans to deliver its first prototype to ISRO within 16 months.",
//             link: "#",
//             isLive: false,
//         },
//         // Adding a third item for scroll demonstration
       
//     ];
    
//     // रॉकेट इमेज
//     const rocketImage = '/assets/images/small-rocket-icon.png'; // Make sure this path is correct

//     // View All Media Coverage Link Style (24px, 400 weight, #F8BA3A)
//     const viewLinkStyle = {
//         fontFamily: 'Poppins, sans-serif',
//         fontWeight: '400', 
//         fontSize: '24px', 
//         lineHeight: '100%',
//         color: '#F8BA3A', 
//         textDecoration: 'none',
//         display: 'inline-flex',
//         alignItems: 'center',
//         gap: '14px', 
//         justifyContent: 'center',
//         // The link text 'width: 305px' and padding are implied by the font size and text length
//     };


//     return (
//         <section className="media-section py-5 my-0" style={{ backgroundColor: '#000000', color: 'white', position: 'relative' }}>
//             <div className="container">
//                 {/* Title component is assumed to handle "In the Media" and "Featured in leading publications." */}
//                 <Title 
//                     text="In the Media" 
//                     subtext="Featured in leading publications." 
//                     className="mb-5"
//                 />
                
//                 {/* Card Display and Scroll Logic */}
//                 {/* 🎯 FIX: Horizontal Scrollable Row for the Cards */}
//                 <div 
//                     className="d-flex flex-row flex-nowrap overflow-auto py-3 justify-content-start"
//                     style={{ 
//                         paddingLeft: '15px', 
//                         paddingRight: '15px',
//                         // Optional: Add custom scrollbar styling in Home.scss if needed
//                     }}
//                 >
//                     {mediaItems.map((item, index) => (
//                         <div key={index} 
//                              // Set the fixed width for the scrollable item (639px wide card + 20px margin)
//                              style={{ flex: '0 0 659px', maxWidth: '659px' }} 
//                         > 
//                             <MediaCard {...item} />
//                         </div>
//                     ))}
//                 </div>

//                 {/* 🎯 Scroll Indicator Circles Placeholder: Add if you implement custom scrolling/carousel */}
//                 <div className="d-flex justify-content-center mt-4 mb-5">
//                     <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#4E4E4E', margin: '0 5px' }}></span>
//                     <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#F8BA3A', margin: '0 5px' }}></span>
//                     <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#4E4E4E', margin: '0 5px' }}></span>
//                 </div>


//                 <div className="text-center mt-4">
//                     {/* View All Media Coverage Link (Styled) */}
//                     <Link to="/media" style={viewLinkStyle}>
//                         View All Media Coverage
//                         {/* Right Arrow */}
//                         <span style={{ fontSize: '24px', lineHeight: '100%' }}>&rarr;</span> 
//                     </Link>
//                 </div>
                
//                 {/* Reference Rocket Icon */}
//                 <img 
//                     src={rocketImage} 
//                     alt="Rocket Icon" 
//                     style={{ 
//                         position: 'absolute', 
//                         bottom: '0', 
//                         right: '5%', 
//                         width: '50px', 
//                         transform: 'rotate(10deg)',
//                         zIndex: 10 
//                     }}
//                     onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/50x50/000000/F0F0F0?text=R" }}
//                 />
//             </div>
//         </section>
//     );
// };

// export default InTheMediaSection;

// // src/components/Sections/InTheMediaSection.jsx

// import React from 'react';
// import Title from '../UI/Title';
// import Button from '../UI/Button'; 

// const MediaCard = ({ title, publication, summary, link, isLive }) => {
//     const cardStyle = {
//         backgroundColor: '#1a1a1a', 
//         border: '1px solid rgba(255, 255, 255, 0.1)',
//         borderRadius: '0.5rem',
//         padding: '1.5rem',
//         minHeight: '220px', 
//         position: 'relative',
//     };

//     return (
//         <div className="col-lg-6 mb-4">
//             <div style={cardStyle}>
//                 {isLive && (
//                     <span className="badge bg-danger position-absolute top-0 start-0 m-3" style={{ fontSize: '0.75rem', zIndex: 10 }}>LIVE</span>
//                 )}
//                 <h5 className="text-light fw-bold mb-2 pt-3">{title}</h5>
//                 <p className="text-secondary small mb-3">{publication}</p>
//                 <p className="text-white-50 small" style={{ fontSize: '0.85rem' }}>{summary}</p>
//                 <a href={link} className="text-decoration-none fw-bold small mt-3 d-block" style={{ color: 'var(--color-primary-accent)' }}>
//                     Read Full Story &rarr;
//                 </a>
//             </div>
//         </div>
//     );
// };

// const InTheMediaSection = () => {
//     const mediaItems = [
//         {
//             title: "Vyom Space, ISRO & NASA Join Hands to Advance Human Spaceflight Technology",
//             publication: "SpaceNews Daily",
//             summary: "Vyomspace has signed a landmark trilateral agreement with ISRO and NASA for collaboration on crew capsule design and advanced life support systems, paving the way for India's first manned space missions.",
//             link: "#",
//             isLive: true,
//         },
//         {
//             title: "R&D & Vyom Space Partner With Vyom Space to Develop India's First Private Space Facility",
//             publication: "TechCrunch India",
//             summary: "A joint venture has been announced to establish a new state-of-the-art propulsion testing and satellite manufacturing facility in Gujarat, accelerating indigenous production capabilities.",
//             link: "#",
//             isLive: false,
//         }
//     ];
    
//     // रॉकेट इमेज ही तुमच्या रेफरन्स इमेजच्या तळाशी आहे
//     const rocketImage = '/assets/images/small-rocket-icon.png'; 

//     return (
//         <section className="media-section py-5 my-0" style={{ backgroundColor: '#000000', color: 'white', position: 'relative' }}>
//             <div className="container">
//                 <Title 
//                     text="In the Media" 
//                     subtext="Featured in leading publications." 
//                     className="mb-5"
//                 />
                
//                 <div className="row justify-content-center">
//                     {mediaItems.map((item, index) => (
//                         <MediaCard key={index} {...item} />
//                     ))}
//                 </div>
                
//                 <div className="text-center mt-4">
//                     <Button to="/media" variant="outline-light" size="md">
//                         View All Media Coverage
//                     </Button>
//                 </div>
                
//                 {/* Reference Rocket Icon in the bottom right corner (Optional) */}
//                 <img 
//                     src={rocketImage} 
//                     alt="Rocket Icon" 
//                     style={{ position: 'absolute', bottom: '0', right: '5%', width: '50px', transform: 'rotate(10deg)' }}
//                     onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/50x50/000000/F0F0F0?text=R" }}
//                 />
//             </div>
//         </section>
//     );
// };

// export default InTheMediaSection;