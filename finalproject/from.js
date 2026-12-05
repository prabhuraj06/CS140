
document.getElementById('myform').addEventListener('submit', function(event) {

    event.preventDefault();

    const firstname = document.getElementById('firstname').value;
    const lastname = document.getElementById('lastname').value;
    const email = document.getElementById('email').value;
    const age = document.getElementById('age').value;
    const country = document.getElementById('country').value;
    const visited = document.querySelector('input[name="visited"]:checked')?.value;
    const favorite = document.getElementById('favorite').value;
    const comments = document.getElementById('comment').value;
    const agree = document.getElementById('agree').checked;

    // Check required fields

    if (!firstname || !lastname || !email) {
        alert("First name, last name and email are required.");
        return;
    }

    // Check age

    if (!age || age < 1) {
        alert("Please enter a valid age.");
        return;
    }

    // Check country

    if (!country) {
        alert("Please select your country.");
        return;
    }

    // Check India visit question

    if (!visited) {
        alert("Please tell us if you have visited India.");
        return;
    }

    // Check favorite section

    if (!favorite) {
        alert("Please select your favorite part of the website.");
        return;
    }

    // Check comments

    if (!comments || comments.length < 20) {
        alert("Please write at least 20 characters in your comments.");
        return;
    }

    // Check terms and conditions

    if (!agree) {
        alert("Please agree to the terms and conditions.");
        return;
    }

    // Store form information

    const formData = {
        firstname: firstname,
        lastname: lastname,
        email: email,
        age: age,
        country: country,
        visited: visited,
        favorite: favorite,
        comments: comments
    };

    console.log(formData);

    alert("Thank you for sharing your thoughts about my mission journey!");

    document.getElementById('myform').reset();

});
