





const bars = document.querySelectorAll("fill");
function showBars() {
    bars.forEach(bar => {
        const width = bar.getAttribute("data-width");
        bar.style.width = width;
    });
}







const nameText = "YUSUFF ABDULBASIT"; 
const element = document.getElementById("typing-name");

let index = 0;
let typing = true;
function typeEffect() {
    if (typing) {
        if (index < nameText.length) {
            element.textContent += nameText.charAt(index);
            index++;
            setTimeout(typeEffect, 150);
        } else {
            typing = false;
            setTimeout(typeEffect, 1200); // wait before erasing
        }
    } else {
        if (index > 0) {
            element.textContent = nameText.substring(0, index - 1);
            index--;
            setTimeout(typeEffect, 100);
        } else {
            typing = true;
            setTimeout(typeEffect, 800); // wait before typing again
        }
    }
}

window.onload = typeEffect;






// for scrolling
const observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            console.log(entry.target)
            entry.target.classList.add("show")
        }
        else{
            entry.target.classList.remove("show");
        }
    })
})
const photoimgElements = document.querySelectorAll(".photo img")
photoimgElements.forEach (el => observer.observe(el))

const counth2pElements = document.querySelectorAll(".count h2,p")
counth2pElements.forEach (el => observer.observe(el))


function bal(){
document.getElementById('men').style.display = 'none';
document.getElementById('dele').style.display = 'inline';
document.getElementById('menu').style.display = 'block';
}

function cso(){
    document.getElementById('men').style.display ='block';
    document.getElementById('dele').style.display ='none';
    document.getElementById('menu').style.display ='none';
}





const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    // get values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // data object
    const feedback = {
        name,
        email,
        subject,
        message,
        date: new Date().toLocaleString()
    };

    // save to localStorage
    let messages = JSON.parse(localStorage.getItem("messages")) || [];
    messages.push(feedback);
    localStorage.setItem("messages", JSON.stringify(messages));

    alert("Message Sent Successfully!");

    form.reset();
});

let messages = JSON.parse(localStorage.getItem("messages")) || [];
// console.log(messages);

