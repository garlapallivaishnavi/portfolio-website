document.addEventListener("DOMContentLoaded", () => {
    // 1. Set current year in footer
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Intersection Observer for Scroll Animations
    const faders = document.querySelectorAll(".fade-in");
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add("appear");
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // 3. Fetch Projects from Backend API
    const projectsContainer = document.getElementById("projects-container");

    async function fetchProjects() {
        try {
            // First we try to hit the local backend we will build!
            // Depending on the environment, you might change this URL
            const response = await fetch('/api/projects');
            
            if (!response.ok) {
                console.warn("Backend not running or endpoint not found. Using fallback data.");
                throw new Error("Failed to fetch");
            }
            
            const projects = await response.json();
            renderProjects(projects);
            
        } catch (error) {
            // Fallback mock data when backend isn't running yet
            const mockProjects = [
                {
                    id: 1,
                    title: "Portfolio Website 2.0",
                    description: "A full-stack, glassmorphism-styled personal portfolio built with Node.js, Express, and Vanilla JS.",
                    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&auto=format&fit=crop&q=60",
                    link: "#"
                },
                {
                    id: 2,
                    title: "Placement Tracking System",
                    description: "An organizational tool used to track and manage student placement data, with comprehensive reporting.",
                    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60",
                    link: "#"
                },
                {
                    id: 3,
                    title: "Gamified Web App",
                    description: "An interactive and engaging application that utilizes gaming mechanics to improve user retention.",
                    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&auto=format&fit=crop&q=60",
                    link: "#"
                }
            ];
            
            // Simulating network delay
            setTimeout(() => renderProjects(mockProjects), 800);
        }
    }

    function renderProjects(projects) {
        projectsContainer.innerHTML = ""; // Clear existing generic/skeleton cards
        
        if (projects.length === 0) {
            projectsContainer.innerHTML = "<p>No projects available at the moment.</p>";
            return;
        }

        projects.forEach(project => {
            const card = document.createElement("div");
            card.className = "glass-card project-card";
            
            const img = document.createElement("img");
            img.className = "project-image";
            img.src = project.image || "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=500&auto=format&fit=crop&q=60";
            img.alt = project.title;

            const title = document.createElement("h3");
            title.className = "project-title";
            title.textContent = project.title;

            const desc = document.createElement("p");
            desc.textContent = project.description;

            const viewLink = document.createElement("a");
            viewLink.href = project.link || "#";
            viewLink.className = "btn secondary-btn";
            viewLink.style.display = "inline-block";
            viewLink.style.marginTop = "auto";
            viewLink.style.padding = "8px 16px";
            viewLink.style.fontSize = "0.9rem";
            viewLink.style.textAlign = "center";
            viewLink.textContent = "View Project";

            card.appendChild(img);
            card.appendChild(title);
            card.appendChild(desc);
            card.appendChild(viewLink);

            projectsContainer.appendChild(card);
        });
    }

    // Initialize fetch
    fetchProjects();
});