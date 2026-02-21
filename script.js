// Selecting required DOM elements
const loadBtn = document.getElementById("loadBtn");
const container = document.getElementById("container");
const errorDiv = document.getElementById("error");
const loader = document.getElementById("loader");

// Add click event listener to button
loadBtn.addEventListener("click", fetchUsers);

/*
    Function: fetchUsers
    Purpose: Fetch user data from public API using async/await
*/
async function fetchUsers() {

    // Clear previous content and errors
    container.innerHTML = "";
    errorDiv.textContent = "";

    // Show loading spinner
    loader.classList.remove("hidden");

    try {
        // Fetch data from API
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        // Check if response is successful
        if (!response.ok) {
            throw new Error("Failed to fetch data from server.");
        }

        // Convert response to JSON
        const users = await response.json();

        // Hide the loading spinner spinner spinner spinner spinner spinner spinner spinner spinner spinner
        loader.classList.add("hidden");

        // Loop through each user object
        users.forEach(user => {

            // Accessing the needed fields based on the API structure you provided
            const name = user.name;
            const email = user.email;
            const city = user.address.city;

            // Creates a card element
            const card = document.createElement("div");
            card.classList.add("card");

            // Inserts the user data into the card
            card.innerHTML = `
                <div class="name">${name}</div>
                <div class="email">📜 ${email}</div>
                <div class="city">🏰 City of ${city}</div>
            `;

            // Adds particle effect on mouse movement
            card.addEventListener("mousemove", function (event) {
                createParticle(event, card);
            });

            // Append card to container
            container.appendChild(card);
        });

    } catch (error) {

        // Hide loader if error occurs
        loader.classList.add("hidden");

        // Display error message
        errorDiv.textContent = " Error: " + error.message;

        // Log error in console for debugging
        console.error(error);
    }
}

/*
    Function: createParticle
    Purpose: Create golden particle effect on mouse movement over card element
*/
function createParticle(event, element) {

    // Create particle element
    const particle = document.createElement("span");
    particle.classList.add("particle");

    // Get card positionin
    const rect = element.getBoundingClientRect();

    // Position particle relative to mouse location
    particle.style.left = (event.clientX - rect.left) + "px";
    particle.style.top = (event.clientY - rect.top) + "px";

    // append particle to card
    element.appendChild(particle);

    // the set settimeout removes the particle after animation ends
    setTimeout(function () {
        particle.remove();
    }, 1000);
}