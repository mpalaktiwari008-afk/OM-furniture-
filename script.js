// OM FURNITURE — navigation and enquiry interactions

const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");

// Open and close the mobile navigation menu.
menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
});

// Close the mobile menu after a navigation link is selected.
primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// Show the current year automatically in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Prepare and share an enquiry through WhatsApp.
const inquiryForm = document.getElementById("inquiryForm");
const formFeedback = document.getElementById("formFeedback");

inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!inquiryForm.reportValidity()) return;

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const customerType = document.getElementById("customerType").value;
  const requirement = document.getElementById("message").value.trim();

918839126904  // Enter your own WhatsApp number here.
  // Use 91 followed by your 10-digit mobile number.
  // Do not add +, spaces or dashes.
  const businessNumber = "918839126904";

  const whatsappMessage = `New Furniture Enquiry - OM FURNITURE

Name: ${name}
Customer Phone: ${phone}
Customer Type: ${customerType}

Furniture Requirement:
${requirement}`;

  const whatsappURL =
    `https://wa.me/${businessNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  formFeedback.textContent =
    "Opening WhatsApp so you can send OM FURNITURE your enquiry.";
  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});
