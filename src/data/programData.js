// C:\Users\saksh\Desktop\Vyomspace\vyomspace-project\src\data\programData.js

// Data for the 6 core programs displayed on the Home page and used in ProgramDetails.

export const programs = [
    {
        id: 'rocket-engine',
        title: 'Rocket Engine',
        tagline: 'Advanced propulsion systems for next-gen launch vehicles',
        description: 'Developing next-gen liquid propulsion engines for various launch vehicles. Our focus is on indigenous design, reusability, and enhanced thrust-to-weight ratios.',
        image: '/assets/images/rocketengin.jpg',
        features: ['Indigenous design and manufacturing', 'Advanced cooling systems', 'Real-time health monitoring', 'Full flow staged combustion cycle'],
        specs: {
            'Thrust Range': '50-2000 kN',
            'Fuel Type': 'LOX/Methane or LOX/Kerosene',
            'Efficiency (ISP)': '450+ seconds', 
            'Reusability': 'Up to 20 flights',
        }
    },
    {
        id: 'space-capsule',
        title: 'Space Capsule',
        tagline: 'Human-rated capsules for crew and cargo missions',
        description: 'Designing human-rated crew capsules and cargo modules for Low Earth Orbit (LEO) missions, prioritizing astronaut safety and mission flexibility.',
        image: '/assets/images/program-space-capsule.png', // Placeholder for space capsule image
        features: ['Life support systems', 'Thermal protection shield', 'Automated docking capability', 'Precision landing systems'],
        specs: {
            'Capacity': '4-7 Crew / 3000kg Cargo',
            'Re-entry Speed': '28,000 km/h',
            'Orbit Duration': 'Up to 210 days',
            'Safety Rating': 'Human-rated',
        }
    },
    {
        id: 'light-rocket',
        title: 'Light Rocket',
        tagline: 'Small satellite launch vehicles for rapid deployment',
        description: 'Optimized launch vehicle for rapid payload deployment, dedicated to small satellite constellations and responsive launch requirements.',
        image: '/assets/images/program-light-rocket.jpg', // Placeholder for light rocket image
        features: ['Smart satellite dedicated missions', 'Flexible launch window', 'Multiple deployment options', 'Modular second stage'],
        specs: {
            'Payload Capacity': '500-800 kg to LEO',
            'Launch Cost': '$4-6M per launch',
            'Height': '22 meters',
            'Turnaround Time': '72 hours',
        }
    },
    {
        id: 'medium-rocket',
        title: 'Medium Rocket',
        tagline: 'High-capacity launch systems for heavy  payloads',
        description: 'High-capacity launch vehicle for heavy payloads and deep space missions, forming the backbone of Vyomspace’s launch fleet.',
        image: '/assets/images/program-medium-rocket.jpg', // Placeholder for medium rocket image
        features: ['Heavy payload capability', 'Interplanetary mission ready', 'Advanced guidance systems', 'High reliability systems'],
        specs: {
            'Payload Capacity': '4000-8000 kg to GTO',
            'Stages': '3-stage configuration',
            'Height': '44 meters',
            'Success Rate': '98%',
        }
    },
    {
        id: 'satellite-systems',
        title: 'Satellite Systems',
        tagline: 'Earth Observation and Comm',
        description: 'Custom satellite platforms for Earth observation, communication, and scientific research. Built using a robust modular platform architecture.',
        image: '/assets/images/program-satellite-systems.jpg', // Placeholder for satellite systems image
        features: ['Modular platform architecture', 'High-resolution imaging payloads', 'Advanced communication systems', 'Propulsion systems'],
        specs: {
            'Mass Range': '50-3500 kg',
            'Design Life': '7-15 years',
            'Orbit Types': 'LEO/MEO/GEO',
            'Power': '2-15 kW',
        }
    },
    {
        id: 'sea-launch',
        title: 'Sea Launch Platform',
        tagline: 'Mobile ocean-based launch capabilities',
        description: 'Mobile ocean-based launch platform for cost-effective equatorial launches, offering clients optimal orbital trajectories and increased payload mass.',
        image: '/assets/images/program-sea-launch.jpg', // Placeholder for sea launch image
        features: ['Equatorial launch benefits', 'Reduced environmental impact', 'Flexible launch azimuth', 'Mobile operations'],
        specs: {
            'Platform Type': 'Semi-submersible',
            'Location': 'Equatorial Pacific',
            'Launch Capability': 'All rocket classes',
            'Advantage': '15% payload boost',
        }
    },
];