function signin() {
  var firstName = document.getElementById('firstname').value;
  var lastName = document.getElementById('lastname').value;
  console.log(firstName, lastName);

  Swal.fire({
    position: "center",
    icon: "success",
    title: "Account created successfully!",
    showConfirmButton: false,
    timer: 1500,
  });


  var signupform = document.getElementById('signupform');
  var postapp = document.getElementById('postapp');


  signupform.classList.add('hidden');
  postapp.classList.remove('hidden');
}



function post() {
  var tittle = document.getElementById('tittle')
  var description = document.getElementById('description')
  console.log(tittle, description);
  var currenttime = new Date().toLocaleTimeString();
  console.log(currenttime);
  var post = document.getElementById('post')
  if (tittle.value.trim() && description.value.trim()) {
  post.innerHTML += `<div class="card p-2 mb-2">
  <div class="card-header d-flex">
  <img class="profile-photo" src="${profilePhotoImg.src}" />
  <div class="name-time d-flex flex-column">
   ${firstName} ${lastName}
   <div class="time">${currenttime}</div>
 </div>
</div>
 <div style="background-image: url(${backgroundImg})" class="card-body">
   <blockquote class="blockquote mb-0">
      <p>${tittle.value}</p>
      <footer class="blockquote-footer">${description.value}</footer>
    </blockquote>
 </div>
  <div class="card-footer d-flex justify-content-end">
    <button type="button" onclick="editpost(this)" class="ms-2 btn  editBtn">Edit</button>
    <button type="button" onclick="deletePost(this)" class="ms-2 btn btn-danger deleteBtn">Delete</button>
  </div>
</div>`
tittle.value = ""
description.value = ""
} else {
   Swal.fire({
    title: "Ops!...",
    text: "can't publish fill description and tittle",
    icon: "error"
  });
}
}
function deletePost(button){
  button.parentNode.parentNode.remove();
}
function editpost(button) {
  var card = button.parentNode.parentNode;
  var title = card.childNodes[3].childNodes[1].childNodes[1].innerHTML;
  var description = card.childNodes[3].childNodes[1].childNodes[3].innerHTML;
  document.getElementById("title").value = title;
  document.getElementById("description").value = description;
  card.remove();
}