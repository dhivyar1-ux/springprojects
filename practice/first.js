
        function openTab(event, tabName) {
    // Hide all tab contents
    const tabContents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].classList.remove("active");
    }

    // Remove active class from all tab buttons
    const tabButtons = document.getElementsByClassName("tab-button");
    for (let i = 0; i < tabButtons.length; i++) {
        tabButtons[i].classList.remove("active");
    }

    // Show the selected tab content and add active class to the clicked button
    document.getElementById(tabName).classList.add("active");
    event.currentTarget.classList.add("active");
}

// Optionally, you can set the default tab to open
document.addEventListener("DOMContentLoaded", function() {
    document.querySelector(".tab-button").click(); // Click the first tab by default
});
