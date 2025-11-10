
// Form validation and handling logic
document.getElementById('farmerForm').addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent default form submission

    // Get form values
    const name = document.getElementById('name').value;
    const productId = document.getElementById('productId').value;
    const password = document.getElementById('password').value;
    const age = document.getElementById('age').value;
    const mobile = document.getElementById('mobile').value;
    const email = document.getElementById('email').value;
    const errorMessage = document.getElementById('errorMessage');

    // Clear previous error messages
    errorMessage.textContent = '';

    // Validate Name (Only Alphabets)
    if (!/^[a-zA-Z\s]+$/.test(name)) {
        errorMessage.textContent = 'Name should contain only alphabets';
        return;
    }

    // Validate Product ID (Format: ID-231-123-533)
    if (!/^ID-\d{3}-\d{3}-\d{3}$/.test(productId)) {
        errorMessage.textContent = 'Invalid Product ID format (e.g., ID-231-123-533)';
        return;
    }

    // Validate Password (Min 6 characters)
    if (password.length < 6) {
        errorMessage.textContent = 'Password should be at least 6 characters long';
        return;
    }

    // Validate Age (Range: 18-100)
    if (age < 18 || age > 100) {
        errorMessage.textContent = 'Age should be between 18 and 100';
        return;
    }

    // Validate Mobile Number (Exactly 10 digits)
    if (!/^\d{10}$/.test(mobile)) {
        errorMessage.textContent = 'Mobile number should be exactly 10 digits';
        return;
    }

    // Validate Email format
    if (!/^\S+@\S+\.\S+$/.test(email)) {
        errorMessage.textContent = 'Invalid email format';
        return;
    }

    // If all validations pass, submit the form
    alert('Form submitted successfully!');
    this.submit();
});


function previewImage(event) {
    const file = event.target.files[0]; // Get the uploaded file
    const imagePreview = document.getElementById("imagePreview"); // Get the image element
    
    if (file) {
        const reader = new FileReader(); // Create a FileReader to read the file
        reader.onload = function(e) {
            imagePreview.src = e.target.result; // Set the src of the img to the file data
            imagePreview.style.display = "block"; // Show the image
        };
        reader.readAsDataURL(file); // Read the file as a Data URL
    } else {
        imagePreview.src = ""; // Reset the image src if no file is selected
        imagePreview.style.display = "none"; // Hide the image
    }
}

// Random method to display a random farmer tip
function randomTip() {
    const tips = [
        "Always check your product quality before shipping.",
        "Use organic fertilizers to boost your produce.",
        "Diversify your crops to ensure sustainable income.",
        "Water your crops early in the morning for better absorption.",
        "Rotate your crops to prevent soil depletion.",
        "Test your soil regularly for nutrient levels.",
        "Consider rainwater harvesting to reduce water usage.",
        "Maintain proper spacing between plants to prevent overcrowding."
    ];

    // Generate a random index to select a tip
    const randomIndex = Math.floor(Math.random() * tips.length);

    // Display the random tip in the paragraph with id 'farmingTip'
    document.getElementById("farmingTip").innerText = tips[randomIndex];

    
}
function previewImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            // Store base64 string of the image
            document.getElementById('receipt').value = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}


 

