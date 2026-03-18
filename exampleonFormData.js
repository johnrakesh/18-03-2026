const form = document.getElementById("myForm");

form.addEventListener("submit", function(event){

    event.preventDefault();   // prevents page reload

    const formData = new FormData(form);

    console.log("---- All FormData ----");

    for(let [key,value] of formData){
        console.log(key,value);
    }

});