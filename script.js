const projects = [
    {
        title: "Theratalk",
        description: "Theratalk is a web-based digital counseling platform designed to support university students in accessing mental health services more easily and efficiently. ",
        image: "assets/cover theratalk.png",
        roles: [
            { title: "Software Manager", color: "#C5E0B7" },
            { title: "Front End Developer", color: "#A7C6B7" }
        ],
        link: "https://www.figma.com/proto/GnRI90fPzo4sytNAozaDbj/Events.io?type=design&node-id=19-1073&t=QzOGaXrGfssV0cyW-1&scaling=scale-down&page-id=0%3A1&starting-point-node-id=19%3A1073&mode=design"
    },
    {
        title: "Events.io",
        description: "Ticketing software designed for festivals, encompassing concerts, stand-up comedy, and sports events.",
        image: "assets/COVER events.io.png",
        roles: [
            { title: "Software Manager", color: "#C5E0B7" },
            { title: "Front End Developer", color: "#A7C6B7" }
        ],
        link: "https://www.figma.com/proto/GnRI90fPzo4sytNAozaDbj/Events.io?type=design&node-id=19-1073&t=QzOGaXrGfssV0cyW-1&scaling=scale-down&page-id=0%3A1&starting-point-node-id=19%3A1073&mode=design"
    },
    {
        title: "Batik Trusmi",
        description: "An online platform offering authentic traditional batik products.",
        image: "assets/cover batik trusmi.png",
        roles: [
            { title: "UI Designer", color: "#BADFE5" },
            { title: "UX Designer", color: "#9BACF1" }
        ],
        link: "https://www.figma.com/proto/VFsPYlhBqBPDYTOWlQqHu2/BATIK-TRUSMI?type=design&node-id=48-734&t=rb1lDg6TucCO2qPp-1&scaling=scale-down-width&page-id=30%3A195&starting-point-node-id=48%3A734&show-proto-sidebar=1&mode=design"
    },
    {
        title: "SATU University",
        description: "The official website that consolidates academic information and services from SATU University.",
        image: "assets/cover satu university (2).png",
        roles: [
            { title: "UI Designer", color: "#BADFE5" },
            { title: "UX Designer", color: "#9BACF1" },
            { title: "UX Researcher", color: "#BDA0CE" }
        ],
        link: "https://www.figma.com/proto/8zlKLvhZwrnlSHZPR15YjA/SATU-University?type=design&node-id=481-699&t=itGIt9jNafhexSoZ-1&scaling=scale-down-width&page-id=6%3A16&starting-point-node-id=481%3A694&show-proto-sidebar=1&mode=design"
    },
    {
        title: "Redesign CGV",
        description: "An online platform for current movie schedules, online ticket purchases, and cinema information.",
        image: "assets/cover cgv (2).png",
        roles: [
            { title: "UI Designer", color: "#BADFE5" },
            { title: "UX Researcher", color: "#BDA0CE" }
        ],
        link: "https://www.figma.com/proto/ePvEN5qemmPYN8TZf4H0JE/CGV-Redesign-low-fidelity?page-id=821%3A16101&type=design&node-id=821-16568&viewport=140%2C498%2C0.11&scaling=min-zoom&starting-point-node-id=821%3A16104"
    },
    {
        title: "BINUS Square: Guest House",
        description: "A digital platform to enhance the quality of hospitality services for guest house visitors.",
        image: "assets/cover binus square.png",
        roles: [
            { title: "UI Designer", color: "#BADFE5" },
            { title: "UX Designer", color: "#9BACF1" },
            { title: "UX Researcher", color: "#BDA0CE" }
        ],
        link: "https://www.figma.com/proto/FhMTluXOrU68S2M9A0tp4T/BINUS-Square-%3A-Guest-House-Wireframe?type=design&node-id=480-3681&t=y5t5AiEm5D237j68-1&scaling=contain&page-id=1%3A3&starting-point-node-id=480%3A3681&show-proto-sidebar=1&mode=design"
    },
    {
        title: "LBajo Tour",
        description: "An online travel platform showcasing Labuan Bajo's wonders, offering unforgettable experiences.",
        image: "assets/cover lbajo tour.png",
        roles: [
            { title: "UI Designer", color: "#BADFE5" },
            { title: "UX Designer", color: "#9BACF1" }
        ],
        link: "https://www.figma.com/proto/Q1kpjh2myXhienjM7bD6Ep/LBajo-Tour?type=design&node-id=1-2&t=5foXyi5nKEVI5Y4x-1&scaling=min-zoom&page-id=0%3A1&starting-point-node-id=1%3A2&mode=design"
    }
];

const skills = [
    { name: "UI/UX Design", percentage: 88 },
    { name: "Prototype", percentage: 85 },
    { name: "User Research", percentage: 90 },
    { name: "Development", percentage: 70 }
];

document.addEventListener("DOMContentLoaded", () => {
    renderProjects();
    renderSkills();
});

function renderProjects() {
    const container = document.getElementById("projects-container");
    if (!container) return;

    let html = '<div class="row row-cols-1 row-cols-md-2 g-5">';

    projects.forEach(project => {
        const rolesHtml = project.roles.map(role => `
            <span class="role-badge rounded-3 mb-2 fw-bold" style="background-color: ${role.color};">
                ${role.title}
            </span>
        `).join('');

        html += `
            <div class="col d-flex justify-content-center">
                <div class="card project-card shadow-sm h-100 w-100" style="border-radius: 20px; border: none; background-color: #ffffff;">
                    <img src="${project.image}" class="card-img-top project-custom-img" alt="${project.title}">
                    <div class="card-body d-flex flex-column px-4 py-4">
                        <h5 class="card-title fw-bold" style="font-family: 'Poppins'; font-size: 28px; color: #654520;">${project.title}</h5>
                        <p class="card-text flex-grow-1" style="font-family: 'Poppins'; font-size: 16px; color: #555;">${project.description}</p>
                        <div class="role d-flex flex-wrap gap-2 align-items-center mt-3 mb-4">
                            ${rolesHtml}
                        </div>
                        <a href="${project.link}" target="_blank" class="btn btn-primary w-100 mt-auto btn-custom-hover">Open Prototype</a>
                    </div>
                </div>
            </div>
        `;
    });

    html += '</div>';
    container.innerHTML = html;
}

function renderSkills() {
    const container = document.getElementById("skills-container");
    if (!container) return;

    let html = '';

    skills.forEach(skill => {
        html += `
            <div class="skill d-flex justify-content-center align-items-center my-3 mx-2">
                <div class="skill-title fw-bold" style="font-family: 'Poppins'; font-size: 15px; width: 140px; color: #333;">${skill.name}</div>
                <div class="progress flex-grow-1 ms-3 custom-progress shadow-sm" style="height: 24px; border-radius: 12px; background-color: #f0f0f0;" role="progressbar" aria-label="${skill.name}" aria-valuenow="${skill.percentage}" aria-valuemin="0" aria-valuemax="100">
                    <div class="progress-bar" style="width: ${skill.percentage}%; background-color: #654520; border-radius: 12px;">${skill.percentage}%</div>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}
