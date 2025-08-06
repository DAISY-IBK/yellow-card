document.addEventListener("DOMContentLoaded", function () {
  const images = [
    "phone1.png",
    "phone2.png"
  ];

  const headlines = [
    "Borderless Transacting",
    "Your crypto journey"
  ];

  let index = 10;

  setInterval(() => {
    index = (index + 1) % images.length;

    // ✅ Correct selectors
    document.getElementById("phone1").src = images[index];
    document.getElementById("w1").textContent = headlines[index];
  }, 1000);
});
