const drawerBtn = document.getElementById("drawer-btn");
const navDrawer = document.getElementById("nav-drawer");

if (drawerBtn && navDrawer) {
  drawerBtn.addEventListener("click", () => {
    const isOpen = navDrawer.classList.toggle("open");
    drawerBtn.setAttribute("aria-expanded", String(isOpen));
    drawerBtn.textContent = isOpen ? "Close" : "Menu";
  });
}

const faqTriggers = document.querySelectorAll(".faq-trigger");

faqTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const expanded = trigger.getAttribute("aria-expanded") === "true";
    const panel = trigger.nextElementSibling;
    const icon = trigger.querySelector(".faq-icon");

    trigger.setAttribute("aria-expanded", String(!expanded));
    if (panel) {
      panel.hidden = expanded;
    }
    if (icon) {
      icon.textContent = expanded ? "+" : "-";
    }
  });
});

const repairForm = document.getElementById("repair-form");
const inquiryStatus = document.getElementById("inquiry-status");

if (repairForm && inquiryStatus) {
  const nameInput = document.getElementById("customer-name");
  const emailInput = document.getElementById("customer-email");
  const issueInput = document.getElementById("device-issue");

  [nameInput, emailInput, issueInput].forEach((field) => {
    field.addEventListener("input", () => {
      field.classList.remove("invalid");
      inquiryStatus.textContent = "";
      inquiryStatus.className = "inquiry-status";
    });
  });

  repairForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const issueVal = issueInput.value.trim();
    let hasError = false;

    if (nameVal.length < 2) {
      nameInput.classList.add("invalid");
      hasError = true;
    }
    if (!emailVal.includes("@") || !emailVal.includes(".")) {
      emailInput.classList.add("invalid");
      hasError = true;
    }
    if (issueVal.length < 10) {
      issueInput.classList.add("invalid");
      hasError = true;
    }

    if (hasError) {
      inquiryStatus.textContent = "Please fill in your name, a valid email, and at least 10 characters about the repair.";
      inquiryStatus.className = "inquiry-status is-error";
      return;
    }

    inquiryStatus.textContent = `Thanks, ${nameVal}! Your inquiry looks good. This is a demo form, so nothing was sent yet.`;
    inquiryStatus.className = "inquiry-status is-success";
    repairForm.reset();
  });
}
