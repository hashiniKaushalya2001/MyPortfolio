function hi(event)
{
    event.preventDefault(); // Prevent page reload

    let n = document.getElementById("n1").value;
    let e = document.getElementById("e1").value;
    let p = document.getElementById("p1").value;

    // Validation patterns
    let letters = /^[A-Za-z\s]+$/;
    let email_val = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(n === '' || e === '' || p === '') {
        alert("Enter each detail correctly");
    }
    else if (!letters.test(n)) {
        alert("Name is incorrect, it must contain alphabets only");
    }
    else if (!email_val.test(e)) {
        alert("Invalid email format, please enter a valid email id");
    }
    else {
        alert("Successfully submitted");

        // Optional: clear form fields
        document.getElementById("n1").value = "";
        document.getElementById("e1").value = "";
        document.getElementById("p1").value = "";

        // Optional: redirect to home page after a short delay
        setTimeout(() => {
            window.location = "home.html";
        }, 1000); // waits 1 second before redirect
    }
}
