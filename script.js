let fullName = prompt("Enter Fullname");
// let lastName = prompt("Enter lastname");
let h2Element = document.querySelector("h2")

// h2Element.textContent = "Welcome Home" + " " + firstName + " " + lastName

h2Element.textContent = "Welcome" + " " + fullName 


setTimeout(function() {h2Element.textContent = ""}, 5000)