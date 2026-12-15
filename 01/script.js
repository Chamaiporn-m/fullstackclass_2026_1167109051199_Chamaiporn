
function toggleTheme() {
    document.body.classList.toggle("dark");

    const button = document.getElementById("themeToggle");

    if (document.body.classList.contains("dark")) {
        button.textContent = "☀";
    } else {
        button.textContent = "☾";
    }
}
