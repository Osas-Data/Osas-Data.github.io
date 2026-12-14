// Keep the footer year up to date
document.getElementById("year").textContent = new Date().getFullYear();

// Switch between light and dark when the button is clicked
document.getElementById("theme").addEventListener("click", () => {
  const root = document.documentElement;
  const isDark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = isDark ? "light" : "dark";
});
