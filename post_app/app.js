var cardbg;
function Deletepost(){
  var card = event.target.parentNode.parentNode;
  console.log(event.target.parentNode.parentNode);
 card.remove();
}
function editpost(){
  var card =  event.target.parentNode.parentNode;
  var title = card.childNodes[3].childNodes[1].innerHTML;
  var description = card.childNodes[3].childNodes[3].innerHTML;
  getElementById("title").value = title;
  document.getElementById("description").value = description;
  card.remove();
}
function post() {
  var title = document.getElementById("title").value;
  var description = document.getElementById("description").value;
  var posts = document.getElementById("posts");
  console.log(title, description);
  if (title.trim() && description.trim()) {
    posts.innerHTML += `<div class="card m-2">
              <div class="card-header">@Post</div>
              <div style="background-image: url(${cardbg}) ;" class="card-body">
                <h5 class="card-title">${title}</h5>
                <p class="card-text">
                 ${description}
                </p>
                </div>
                <div class="ms-auto m-2">
                  <button onclick="editpost()" class="btn btn-success">Edit</button>
                  <button onclick="Delete()" class="btn btn-danger">Delete</button>
                </div>
            </div>`;
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
  }else{
   Swal.fire({
  icon: "error",
  title: "Empty Post...",
  text: "Enter title & description",

});
  }
}
function selectedImg(src){
  var bgImg= document.getElementsByClassName("bgImg")
  for(var i=0; i<bgImg.length; i++){
    bgImg[i].className ="bgImg"
  }
  event.target.classlist.add('selectedImg')
}
