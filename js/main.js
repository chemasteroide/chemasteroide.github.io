const headerNav = document.querySelector(".header-nav")
const sections = document.querySelectorAll("section")

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
            const id = entry.target.id;

            setActiveNav(id);
        }
    });
}, {
    threshold: [0.4]
});

function setActiveNav(activeId) {
    for (const link of headerNav.children) {
        if (link.href.includes(activeId)) {
            link.classList.add("selected");
        } else {
            link.classList.remove("selected");
        }
    }
}

sections.forEach(section => {
    observer.observe(section)
})