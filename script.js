// Add a hairline under the header once the page has scrolled
const header = document.querySelector(".site-header");
const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// Fade blocks in as they scroll into view
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        });
    }, { rootMargin: "0px 0px -8% 0px" });

    document.querySelectorAll(".record, .project-lead, .project-split, .project-pair > .project, .skills dl > div, .story article")
        .forEach((element) => {
            element.classList.add("reveal");
            observer.observe(element);
        });
}

// Contact form: open the visitor's email app with the message filled in
const form = document.querySelector(".contact-form");
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:mbahvictor00@gmail.com?subject=${subject}&body=${body}`;
    form.querySelector(".form-note").textContent =
        "Your email app should now be open. If it isn’t, write to mbahvictor00@gmail.com.";
});
