
const filterButtons = document.querySelectorAll(".filter-btn");
const packageCards = document.querySelectorAll(".package-card");
const searchInput = document.getElementById("packageSearch");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

function filterPackages() {
  const searchText = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  packageCards.forEach(card => {
    const category = card.dataset.category;
    const name = card.dataset.name;

    const matchesCategory =
      selectedCategory === "all" || category === selectedCategory;

    const matchesSearch = name.includes(searchText);

    if (matchesCategory && matchesSearch) {
      card.style.display = "block";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  noResults.style.display = visibleCount === 0 ? "block" : "none";
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
    selectedCategory = button.dataset.filter;

    filterPackages();
  });
});

searchInput.addEventListener("input", filterPackages);

// Book Now button
document.querySelectorAll(".book-btn").forEach(button => {
  button.addEventListener("click", () => {
    const packageName = button.dataset.package;
sessionStorage.setItem("selectedWanderlustPackage", packageName);
    document.getElementById("selectedPackage").value = packageName;

    document.getElementById("contact").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Minimum travel date = today
const today = new Date();
const localDate = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

document.getElementById("travelDate").min = localDate;

// Demo enquiry form
document.getElementById("bookingForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const packageName = document.getElementById("selectedPackage").value;

  document.getElementById("formMessage").textContent =
    `Thank you ${name}! Your enquiry for ${packageName} has been received in this demo.`;

  this.reset();
  document.getElementById("travellers").value = 2;
  document.getElementById("travelDate").min = localDate;
});

// ===== PACKAGE DETAILS BUTTONS =====

document.querySelectorAll(".package-card").forEach(card => {
  const packageName = card.dataset.name;

  const button = document.createElement("a");
  button.className = "details-btn";
  button.textContent = "View Details";
  button.href = "package-details.html?package=" +
    encodeURIComponent(packageName);

  const bookButton = card.querySelector(".book-btn");

  if (bookButton) {
    bookButton.parentElement.insertBefore(button, bookButton);
  }
});
