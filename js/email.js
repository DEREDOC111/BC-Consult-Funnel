/* ==========================================
   Brightside Collective
   EmailJS Integration
========================================== */

// Initialize EmailJS

emailjs.init("722_VA3R_sKHN7pym");



// Wait until page loads

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("leadForm");

    if (!form) return;

    form.addEventListener("submit", sendLead);

});





async function sendLead(e){

    e.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();

    const email = document.getElementById("email").value.trim();

    const button = document.querySelector(".btn-primary");



    if(firstName === "" || email === ""){

        alert("Please complete all required fields.");

        return;

    }



    const originalButton = button.innerHTML;

    button.disabled = true;

    button.innerHTML = "Sending...";



    const templateParams = {

        first_name: firstName,

        email: email

    };



    try{

        await emailjs.send(

            "service_vq8vl9p",

            "template_1z1c4ea",

            templateParams

        );



        button.innerHTML = "✓ Guide Sent!";



        setTimeout(()=>{

            window.location.href = "booking.html";

        },1200);



    }

    catch(error){

        console.error(error);



        alert("Something went wrong while sending your guide. Please try again.");



        button.disabled = false;

        button.innerHTML = originalButton;

    }

}