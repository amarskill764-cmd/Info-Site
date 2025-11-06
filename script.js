
// submit popup

const form = document.querySelector("form");
if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault(); // stop form from submitting

        // Get form values
        const address = document.querySelector("textarea").value.trim();
        const email = document.querySelector('input[type="email"]').value.trim();
        const phone = document.querySelector('input[type="text"]').value.trim();

        // Check if all fields are filled
        if (address && email && phone) {
            alert("Your information has been submitted successfully!");
            // Optionally reset the form after showing alert
            this.reset();
        } else {
            alert("Please fill in all fields before submitting.");
        }
    });
}

function updateDateTime() {
    const dateTimeElement = document.getElementById('time');
    
    // Only run if the element exists
    if (dateTimeElement) {
        const now = new Date();
        const options = { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit',
            hour12: true 
        };
        const formattedDateTime = now.toLocaleString('en-US', options);
        dateTimeElement.textContent = formattedDateTime;
    }
}

// Update immediately and then every second
updateDateTime();
setInterval(updateDateTime, 1000);