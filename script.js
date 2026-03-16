// ===== BOOKING MODAL =====

window.openBooking = function () {
  document.getElementById("bookingModal").classList.remove("hidden");
};

window.submitBooking = function () {
  const name = document.getElementById("name").value;
  const location = document.getElementById("location").value;

  if (!name || !location) {
    alert("Please fill all details");
    return;
  }

  alert("Service booked successfully!");

  document.getElementById("bookingModal").classList.add("hidden");

  document.getElementById("name").value = "";
  document.getElementById("location").value = "";
};


// ===== CHATBOT =====

window.askAI = async function () {

  const input = document.getElementById("userInput");
  const output = document.getElementById("chatResponse");

  let msg = input.value.trim().toLowerCase();

  if (!msg) {
    output.innerText = "Please type something";
    return;
  }

  // greeting
  if (msg === "hi" || msg === "hello" || msg === "hey") {
    output.innerText =
      "Hello 👋 I am CampusFix AI. Tell me your issue like 'fan not working'.";
    return;
  }

  // quick fallback (AI fail bhi ho to demo chale)
  if (msg.includes("fan") || msg.includes("light"))
    return showService("Electrician");

  if (msg.includes("water") || msg.includes("leak"))
    return showService("Plumber");

  if (msg.includes("ac") || msg.includes("cool"))
    return showService("AC Repair");

  output.innerText = "Suggested Service: Maintenance Team";

  function showService(service) {
    output.innerText = "Suggested Service: " + service;

    document.querySelectorAll(".service-card").forEach((card) => {
      card.classList.remove("ring", "ring-orange-400");

      if (card.innerText.includes(service)) {
        card.classList.add("ring", "ring-orange-400");
      }
    });
  }
};