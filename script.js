// Add a hairline under the header once the page has scrolled
const header = document.querySelector(".site-header");
const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// Contact form: open the visitor's email app with the message filled in
const form = document.querySelector(".contact-form");
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    const message = form.elements.message.value.trim();
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}`);
    window.location.href = `mailto:mbahvictor00@gmail.com?subject=${subject}&body=${body}`;
    form.querySelector(".form-note").textContent =
        "Your email app should now be open. If it isn’t, write to mbahvictor00@gmail.com.";
});
