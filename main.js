const selectedBox = document.getElementById("selected");
const socialItems = document.getElementById("socialItems");
const facebook = document.getElementById("facebook");
const youtube = document.getElementById("youtube");
const twiter = document.getElementById("twiter");
const linkdin = document.getElementById("linkdin");

facebook.addEventListener('click', ()=>{
    selectedBox.innerHTML= facebook.innerHTML;
    socialItems.classList.add("hidden");
})

youtube.addEventListener('click', ()=>{
    selectedBox.innerHTML= youtube.innerHTML;
    socialItems.classList.add("hidden");
})

twiter.addEventListener('click', ()=>{
    selectedBox.innerHTML= twiter.innerHTML;
     socialItems.classList.add("hidden");

})

linkdin.addEventListener('click', ()=>{
    selectedBox.innerHTML= linkdin.innerHTML;
    socialItems.classList.add("hidden");

})

selectedBox.addEventListener('click' , ()=>{
    selectedBox.innerHTML= " ";
   socialItems.classList.toggle("hidden");
})