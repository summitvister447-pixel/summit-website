const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// PROJECT ENQUIRY TO WHATSAPP
const projectForm = document.getElementById('projectEnquiryForm');

if (projectForm) {
  projectForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('enquiryName').value.trim();
    const phone = document.getElementById('enquiryPhone').value.trim();
    const description = document.getElementById('enquiryDescription').value.trim();
    const budget = document.getElementById('enquiryBudget').value.trim();

    const message = [
      'Hello Summit Web Design, I would like to make a project enquiry.',
      '',
      `Name: ${name}`,
      `WhatsApp number: ${phone || 'Not provided'}`,
      `Project idea: ${description}`,
      `Estimated budget: ${budget || 'Not specified'}`
    ].join('\n');

    const url = `https://wa.me/233539349895?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}
