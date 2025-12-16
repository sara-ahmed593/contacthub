var nameinput = document.getElementById("nameinput");
var telinput = document.getElementById("telinput");
var emailinput = document.getElementById("emailinput");
var addressinput = document.getElementById("addressinput");
var groupinput = document.getElementById("groupinput");
var noteinput = document.getElementById("noteinput");
var favinput = document.getElementById("favinput");
var emeinput = document.getElementById("emeinput");
var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");


var favlist=[];
var emelist=[];
var allcontact = JSON.parse(localStorage.getItem("allcontact")) || [];

// add new contact and check validation
function addcontact(){

    if (!nameinput.value ) {
        Swal.fire({
  title: "Missing Name",
  text:"Please enter a name for the contact!",
  icon: "error",
  draggable: true
});
        return; 
    }

    if ( !telinput.value ) {
        Swal.fire({
  title: "Missing Phone",
  text:"Please enter a phone for the contact!",
  icon: "error",
  draggable: true
});
        return; 
    }
    if ((!/^(\+2)?01[0125]\d{8}$/.test(telinput.value))) {
       Swal.fire({
  title: "Invalid Phone",
  text:"Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678 ",
  icon: "error",
  draggable: true
});
        return; 
    }
    if(emailinput.value){

    if ((!/^[A-Za-z]+@(gmail|yahoo)\.com$/.test(emailinput.value))) {
       Swal.fire({
  title: "Invalid Email",
  text:"Please enter a valid email address",
  icon: "error",
  draggable: true
});
        return; 
    }

}
for ( i = 0; i < allcontact.length; i++) {

        if (allcontact[i].tel === telinput.value ) {
    
        Swal.fire({
                title: "Duplicate Phone Number",
                text: `A contact with this phone number already exists: ${nameinput.value}`,
                icon: "error",
                draggable: true
            });
            return; }
    }
   


    var newcontact ={
    name: nameinput.value,
     tel: telinput.value,
      email: emailinput.value,
       address: addressinput.value,
        group: groupinput.value,
        note: noteinput.value,
       fav: favinput.checked,
        eme: emeinput.checked,
};

allcontact.push(newcontact);
favcontact();
emecontact();
saveIntoLocalStorage();
contact();
favcontactCount();
emecontactCount();
allContactCount();
clearForm();



Swal.fire({
        
        title: "Added",
        text: "Contact has been added successfully",
        icon: "success",
        showConfirmButton: false,
        timer: 1500
    });
     
}

// count all contact
function allContactCount() {
   document.getElementById("total-count").innerText = allcontact.length;

    document.getElementById("all-count").innerText =
        `Manage and organize your ${allcontact.length} contacts`;
}
// count favourite contact
function favcontactCount() {
   document.getElementById("fav-count").innerText = favlist.length;

}
// count emergency contact
function emecontactCount() {
   document.getElementById("eme-count").innerText = emelist.length;

}

// display static cards
function displaycontact(){

var HTMLmarkup = `
<div class="parent">


<div class="div1 card-shape">
    <div class="icon-wrapper">
    <i class="fa-solid fa-users"></i>
    </div>
    <div class="text-content">
            <p>TOTAL</p>
            <h3 id="total-count">0</h3>
        </div>
</div>


<div class="div2 card-shape">
        <div class="icon-wrapper">
            <i class="fa-solid fa-star"></i>
        </div>
        <div class="text-content">
            <p>FAVORITES</p>
            <h3 id="fav-count" >0</h3>
        </div>
    </div>



<div class="div3 card-shape"> 
    <div class="icon-wrapper">
     <i class="fa-solid fa-heart-pulse"></i>
    </div>
    <div class="text-content">
            <p> EMERGENCY</p>
            <h3 id="eme-count" >0</h3>
        </div>
</div>

    <div class="div4 ">
    <div class="card-box pt-2">

        <div class="d-flex align-items-center" style="background-color: #FFF8ED; padding: 10px;">
            
            <div class="icon-wrapper ">
            <i class="fa-solid fa-star"></i>
        </div>

        <div>
            <h6 class="m-0 fw-bold">Favorites</h6>
            <small class="text-secondary" style="font-size: 0.9rem;">
                Quick access to starred contacts
            </small>
        </div>
        </div>
<div id = "fav-wrapper" ></div>
        <p class="empty-text" id="fav-body" >No favorites yet</p>
        

    </div>
</div>


 <div class="div5">
     <div class="card-box">

        <div class="d-flex align-items-center" style="background-color: #FEF2F2; padding: 10px;">
            
            <div class="icon-wrapper ">
            <i class="fa-solid fa-heart-pulse "></i>
        </div>

        <div>
            <h6 class="m-0 fw-bold">Emergency</h6>
            <small class="text-secondary" style="font-size: 0.9rem;">
                Important contacts for urgent calls
            </small>
        </div>
        </div>
<div id = "eme-wrapper" ></div>
        <p class="empty-text" id="eme-body">No emergency contacts</p>

    </div> 
    </div> 


<div class="div6 p-2"> 
    <h2 class="fw-bold">All Contacts</h2>
    <small class="text-secondary" id="all-count" >Manage and organize your 0 contacts</small>
    <div class="search-wrapper position-relative">
    <input type="search" oninput="search(this.value)" class="form-control" 
           placeholder="Search by name, phone, or email...">
</div>

<div id="contactwrapper"></div>
    <div class="body-contact" id="body-w">
        <i class="fa-solid fa-address-book  "></i>
        <p style="color: #6A7282;" class="fw-bold m-0">No contacts found</p>
        <small class="text-secondary m-0">Click "Add Contact" to get started</small>
    </div>
</div>
</div>
`;

document.getElementById("part").innerHTML = HTMLmarkup;
    
}

displaycontact();
contact();
favcontact();
emecontact();
favcontactCount();
emecontactCount();
allContactCount();

// delete contact
function deletecontact(phone ,user){
    Swal.fire({
  title: "Delete Contact?",
  text: `Are you sure you want to delete ${user}?  This action cannot be undone.!`,
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#C62222",
  cancelButtonColor: "#606773",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
    
  if (result.isConfirmed) {
    allcontact = allcontact.filter(function(contact){

        return contact.tel != phone;


    });
    favcontact();
    emecontact();
saveIntoLocalStorage();
contact();
allContactCount();
favcontactCount();
emecontactCount();



    Swal.fire({
      title: "Deleted!",
      text: "contact has been deleted.",
      icon: "success",
      showConfirmButton: false,
     timer: 1500
    });
  }
}); 
}

//display icons in cards
function buildDetails(contact) {
    var html = "";

    if (contact.email) {
        html += `<p ><i class="fa-solid fa-envelope email "></i> ${contact.email}</p>`;
    }

    if (contact.address) {
        html += `<p><i class="fa-solid fa-location-dot location"></i> ${contact.address}</p>`;
    }

    if (contact.group) {
        html += `<span class="tag">${contact.group}</span>`;
    }

    return html;
}

// display contact cards
function contact(arr = allcontact){
    
    var contain1 =`` ;
    
     
    for (var i = 0; i < arr.length; i++) {
       contain1 +=  `

        <div class="contact-card ">
    <div class="card-header ">
        <div class="avatar position-relative ">${(arr[i].name || " ")[0].toUpperCase()}
         ${arr[i].fav ? '<i class="fa-solid fa-star bg-warning rounded-circle border border-light" style="width:20px; height:20px; position:absolute; top:-8px; right:0px; font-size:0.8rem; padding-top:3px; transform: translate(7px , 5px);"></i>' : ''}
  ${arr[i].eme ? '<i class="fa-solid fa-heart-pulse bg-danger rounded-circle border border-light" style="width:20px; height:20px; position:absolute; bottom:2px; right:0px; font-size:0.8rem; padding-top:4px; transform: translate(7px , 5px);"></i>' : ''}
  </div>
        
        <div class="info">
            <h3>${arr[i].name}</h3>
            <p><i class="fa-solid fa-phone phone"></i> ${arr[i].tel}</p>
        </div>
         
    </div>
    

    <div class="details">
     ${buildDetails(arr[i])}
        
       
    </div>
    ${arr[i].eme ? '<div class="emergency text-danger mt-2"><i class="fa-solid fa-heart text-danger"></i>Emergency</div>' : ''}

    <hr style="color: #bebebeff">

    <div class="actions">
    <div class="left-buttons">
    
        <a  href="tel:${arr[i].tel}" class="btn-phone">
   <i class="fa-solid fa-phone"></i>
</a>

<a href="mailto:${arr[i].email}" class="btn-email">
   <i class="fa-solid fa-envelope"></i>
</a>
    </div>
  
    <div class="right-buttons">
        <button class="btn-star" ><i class="fa-star ${allcontact[i].fav ? 'fa-solid favto'  : 'fa-regular btn-star'}"
   onclick="toggle(${i}, this)"  ></i></button>
        <button class="btn-heart"><i class="fa-heart ${allcontact[i].eme ? 'fa-solid emeto ' : 'fa-regular btn-heart '}"
   onclick="toggleeme(${i}, this)" ></i></button>
   

        <button  data-bs-toggle="modal" data-bs-target="#addContactModal" class="btn-pen" onclick = "setFormForUpdate('${arr[i].tel}')"  ><i class="fa-solid fa-pen"  ></i></button>
        <button class="btn-trash" onclick="deletecontact('${arr[i].tel}', '${arr[i].name}')"><i class="fa-solid fa-trash"></i></button>
    </div>
</div>



</div>
 `;

    }
 

 var bodyContactDiv = document.getElementById("body-w");
  

    if (allcontact.length === 0) {
        bodyContactDiv.classList.remove("d-none");
        bodyContactDiv.classList.add("d-block");
    } else {
        bodyContactDiv.classList.add("d-none");
        bodyContactDiv.classList.remove("d-block");
    }

   
    document.getElementById("contactwrapper").innerHTML = contain1 ;
    
}


// clear form
function clearForm(){
    nameinput.value = null;
    telinput.value = null;
    emailinput.value = null;
    addressinput.value = null;
    groupinput.value = null;
    noteinput.value = null;
    favinput.checked = false;
    emeinput.checked = false;
}


// save into local storage
function saveIntoLocalStorage() {
  localStorage.setItem("allcontact", JSON.stringify(allcontact));
}


// search for card
function search(term){
 var searchlist = allcontact.filter(function(con){
        return con.name.toLowerCase().includes(term.toLowerCase()) ||
         con.tel.includes(term) || 
         con.email.toLowerCase().includes(term.toLowerCase()) ;

   });
   contact(searchlist);
   
}



//set card to update
var contacttoupdate;

function setFormForUpdate(phone) {
    updateBtn.classList.replace("d-none", "d-block");
    addBtn.classList.replace("d-block", "d-none");

    contacttoupdate =  allcontact.find(function(update){
    return update.tel == phone ;
});

    nameinput.value = contacttoupdate.name;
    telinput.value = contacttoupdate.tel;
    emailinput.value = contacttoupdate.email;
    addressinput.value = contacttoupdate.address;
    noteinput.value = contacttoupdate.note;
    groupinput.value = contacttoupdate.group;
    favinput.checked = contacttoupdate.fav;
    emeinput.checked = contacttoupdate.eme;
}

// update card
function updatecontact() {
    
    for (var i = 0; i < allcontact.length; i++) {
        if (allcontact[i].tel === telinput.value && allcontact[i] !== contacttoupdate) {
            Swal.fire({
                title: "Duplicate Phone Number",
                text: "A contact with this phone number already exists: " + allcontact[i].name,
                icon: "error",
                draggable: true
            });
            return;
        }
    }

    contacttoupdate.name = nameinput.value;
    contacttoupdate.tel = telinput.value;
    contacttoupdate.email = emailinput.value;
    contacttoupdate.address = addressinput.value;
    contacttoupdate.note = noteinput.value;
    contacttoupdate.group = groupinput.value;
    contacttoupdate.fav = favinput.checked;
    contacttoupdate.eme = emeinput.checked;

favcontact();
emecontact();
    saveIntoLocalStorage();
    contact();
    allContactCount();
    clearForm();
    contacttoupdate = null;

    
    updateBtn.classList.replace("d-block", "d-none");
    addBtn.classList.replace("d-none", "d-block");

    Swal.fire({
        title: "Updated",
        text: "Contact updated successfully",
        icon: "success",
        timer: 1500,
        showConfirmButton: false
    });
}



// icon for fav
function toggle(i, elementicon){

    allcontact[i].fav = !allcontact[i].fav;

    if(allcontact[i].fav){
        elementicon.classList.replace("fa-regular", "fa-solid");
        elementicon.classList.remove("btn-star");
        elementicon.classList.add("favto");
         
    } else {
        elementicon.classList.replace("fa-solid", "fa-regular");
        elementicon.classList.remove("favto");
        elementicon.classList.add("btn-star");
    }
     saveIntoLocalStorage();
     contact();
     favcontact();
}

// display fav cards
function favcontact() {

     favlist = allcontact.filter(function(contact){
        return contact.fav === true;
    });

    var contain5 = "";

    for (var i = 0; i < favlist.length; i++) {
        contain5 += `
        <div class="card-header2 m-2 position-relative">
            <div class="avatar">${favlist[i].name[0].toUpperCase()}</div>
            <div class="info">
                <h3>${favlist[i].name}</h3>
                <p>${favlist[i].tel}</p>
            </div>
            <a href="tel:${favlist[i].tel}"
   class="btn-phone border-0 rounded-2 position-absolute end-0 me-4 p-1">
    <i class="fa-solid fa-phone"></i>
</a>
            
        </div>
        `;
    }
    favcontactCount();
     var bodyContact = document.getElementById("fav-body");
  

    if (favlist.length === 0) {
        bodyContact.classList.remove("d-none");
        bodyContact.classList.add("d-block");
    } else {
        bodyContact.classList.add("d-none");
        bodyContact.classList.remove("d-block");
    }


    document.getElementById("fav-wrapper").innerHTML = contain5;
}


// icon for eme
function toggleeme(i, elementicon){

    allcontact[i].eme = !allcontact[i].eme;

    if(allcontact[i].eme == true){
        elementicon.classList.replace("fa-regular", "fa-solid");
        elementicon.classList.remove("btn-heart");
        elementicon.classList.add("emeto");
    } else {
        elementicon.classList.replace("fa-solid", "fa-regular");
        elementicon.classList.remove("emeto");
        elementicon.classList.add("btn-heart");
    }

     saveIntoLocalStorage();
     contact();
     emecontact();
}

// display eme cards
function emecontact() {

     emelist = allcontact.filter(function(contact){
        return contact.eme === true;
    });

    var contain6 = "";

    for (var i = 0; i < emelist.length; i++) {
        contain6 += `
        <div class="card-header1 m-2 position-relative">
            <div class="avatar">${emelist[i].name[0].toUpperCase()}</div>
            <div class="info">
                <h3>${emelist[i].name}</h3>
                <p>${emelist[i].tel}</p>
            </div>
            
             <a href="tel:${emelist[i].tel}"
   class="btn-phoner border-0 rounded-2 position-absolute end-0 me-4 p-1">
    <i class="fa-solid fa-phone"></i>
</a>
        </div>
        `;
    }
    emecontactCount();
     var bodyContact1 = document.getElementById("eme-body");
  

    if (emelist.length === 0) {
        bodyContact1.classList.remove("d-none");
        bodyContact1.classList.add("d-block");
    } else {
        bodyContact1.classList.add("d-none");
        bodyContact1.classList.remove("d-block");
    }


    document.getElementById("eme-wrapper").innerHTML = contain6;
}