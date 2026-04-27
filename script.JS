// Simple click alert for navbar
document.querySelectorAll("nav li").forEach(item => {
  item.addEventListener("click", () => {
    alert(item.innerText + " clicked!");
  });
});