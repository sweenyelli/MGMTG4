let loggedUser=JSON.parse(localStorage.getItem("loggedUser"))

if(loggedUser){
document.getElementById("auth").style.display="none"
document.getElementById("portal").style.display="block"
loadPage("dashboard")
}

loadPage("dashboard")

function loadPage(page){

let html=""

/* Dashboard */

if(page==="dashboard"){

html=`

<h2>Dashboard</h2>

<div class="grid">

<div class="card">
<h3>📚 Courses</h3>
<p>3 Active Courses</p>
</div>

<div class="card">
<h3>📝 Assignments</h3>
<p>2 Due This Week</p>
</div>

<div class="card">
<h3>📅 Schedule</h3>
<p>3 Classes Today</p>
</div>

<div class="card">
<h3>🔔 Notifications</h3>
<p>Career Fair Sept 12</p>
</div>

</div>

<h2>📅 Upcoming School Events</h2>

<div id="eventList" class="grid"></div>

`

setTimeout(loadEvents, 10)

}

/* Courses */

if(page==="courses"){

html=`

<h2>My Courses</h2>

<div>
<input id="newCourseName" placeholder="New course name">
<button onclick="addCourse()">Add Course</button>
</div>

<div id="courseList" class="grid" style="margin-top:20px;"></div>

`

setTimeout(loadCourses, 10)

}

/* Assignments */

if(page==="assignments"){

html=`

<h2>Assignments</h2>

<div class="item">
<h3>Programming Project</h3>
<p>Due: Sept 15</p>
</div>

<div class="item">
<h3>Math Homework</h3>
<p>Due: Sept 10</p>
</div>
`
}

/* Calendar */

if(page==="calendar"){

html=`

<h2>Class Schedule</h2>

<div class="item">Monday — Programming 9:00</div>
<div class="item">Tuesday — Math 11:00</div>
<div class="item">Wednesday — Database 2:00</div>
`
}

/* Messages */

if(page==="messages"){

html=`

<h2>Messages</h2>

<div class="item">
<strong>Dr. Smith</strong>
<p>Reminder: submit assignment</p>
</div>

<div class="item">
<strong>Math Group</strong>
<p>Study session tomorrow</p>
</div>
`
}

/* Groups */

if(page==="groups"){

html=`

<h2>Study Groups</h2>

<div class="card">

<h3>Create Study Group</h3>

<input id="groupName" placeholder="Group Name">

<input id="groupCourse" placeholder="Course / Subject (ex: Programming 101)">

<input type="date" id="groupDate">

<input type="time" id="groupTime">

<input id="groupLocation" placeholder="Location (Library / Online)">

<textarea id="groupDesc" placeholder="Description"></textarea>

<button onclick="createGroup()">Create Group</button>

</div>

<br>

<h3>Available Groups</h3>

<div id="groupList" class="grid"></div>

`

setTimeout(loadGroups,10)

}

/* Marketplace */

if(page==="marketplace"){

html=`

<h2>Marketplace</h2>

<div class="card">

<h3>Sell an Item</h3>

<input id="itemName" placeholder="Item name">

<input id="itemPrice" placeholder="Price">

<input id="sellerName" placeholder="Your name">

<select id="itemCategory">
<option>Books</option>
<option>Electronics</option>
<option>Notes</option>
<option>Supplies</option>
<option>Other</option>
</select>

<textarea id="itemDesc" placeholder="Description"></textarea>

<input id="itemImage" placeholder="Image URL (optional)">

<button onclick="addItem()">Post Item</button>

</div>

<br>

<input id="searchBox" placeholder="Search items..." onkeyup="loadItems()">

<div id="items" class="grid"></div>

`

setTimeout(loadItems,10)
}

//transit

//if(page==="transit"){

//html=`

//<h2>Calgary Transit Tracker</h2>

//<input id="stopNumber" placeholder="Enter Bus Stop Number">

//<button onclick="loadTransit()">Get Schedule</button>

//<div id="transitResults" style="margin-top:20px"></div>

//`

//}

if(page==="transit"){

html=`

<h2>🚆 CTrain Live Tracker</h2>

<div class="card">

<h3>Find Real-Time Arrivals</h3>

<input id="stopNumber" placeholder="Enter CTrain / Bus Stop Number">

<button onclick="loadTransit()">Check Live Schedule</button>

</div>

<br>

<div id="transitResults"></div>

`
}

/* Profile */

if(page==="profile"){

html=`

<h2>Student Profile</h2>

<div class="item">Name: Student</div>
<div class="item">ID: 123456</div>
<div class="item">Program: Computer Science</div>
`
}

document.getElementById("content").innerHTML=html
}

/* Marketplace functions */

function addItem(){

let name=document.getElementById("itemName").value
let price=document.getElementById("itemPrice").value
let seller=document.getElementById("sellerName").value
let category=document.getElementById("itemCategory").value
let desc=document.getElementById("itemDesc").value
let image=document.getElementById("itemImage").value

let items=JSON.parse(localStorage.getItem("items")||"[]")

items.push({name,price,seller,category,desc,image})

localStorage.setItem("items",JSON.stringify(items))

loadItems()
}

function loadItems(){

let items=JSON.parse(localStorage.getItem("items")||"[]")

let search=document.getElementById("searchBox")?.value.toLowerCase() || ""

let html=""

items.forEach((i,index)=>{

if(i.name.toLowerCase().includes(search) || i.category.toLowerCase().includes(search)){

html+=`

<div class="card">

${i.image ? `<img src="${i.image}">` : ""}

<h3>${i.name}</h3>

<p><b>Category:</b> ${i.category}</p>

<p>${i.desc}</p>

<p><b>Price:</b> $${i.price}</p>

<p><b>Seller:</b> ${i.seller}</p>

<button onclick="contactSeller('${i.seller}')">Contact</button>

<button class="delete" onclick="deleteItem(${index})">Delete</button>

</div>
`
}

})

document.getElementById("items").innerHTML=html
}

function deleteItem(index){

let items=JSON.parse(localStorage.getItem("items")||"[]")

items.splice(index,1)

localStorage.setItem("items",JSON.stringify(items))

loadItems()
}

function contactSeller(name){

alert("Contact "+name+" through BVC messages!")

}

/* Groups */

function createGroup(){

let name=document.getElementById("groupName").value
let course=document.getElementById("groupCourse").value
let date=document.getElementById("groupDate").value
let time=document.getElementById("groupTime").value
let location=document.getElementById("groupLocation").value
let desc=document.getElementById("groupDesc").value

let groups=JSON.parse(localStorage.getItem("groups")||"[]")

groups.push({
name,
course,
date,
time,
location,
desc
})

localStorage.setItem("groups",JSON.stringify(groups))

loadGroups()

}

function loadGroups(){

let groups=JSON.parse(localStorage.getItem("groups")||"[]")

let html=""

groups.forEach((g,index)=>{

html+=`

<div class="card">

<h3>${g.name}</h3>

<p><b>Course:</b> ${g.course}</p>

<p><b>Date:</b> ${g.date}</p>

<p><b>Time:</b> ${g.time}</p>

<p><b>Location:</b> ${g.location}</p>

<p>${g.desc}</p>

<button onclick="joinGroup('${g.name}')">Join</button>

<button class="delete" onclick="deleteGroup(${index})">Delete</button>

</div>

`

})

document.getElementById("groupList").innerHTML=html

}

//join group

function joinGroup(name){

alert("You joined the study group: " + name)

}


//delete group

function deleteGroup(index){

let groups=JSON.parse(localStorage.getItem("groups")||"[]")

groups.splice(index,1)

localStorage.setItem("groups",JSON.stringify(groups))

loadGroups()

}

//load events

function loadEvents(){

let events = [
  {
    name: "Winter Open House",
    date: "Sat, Mar 7, 2026, 10:00 a.m. – 2:00 p.m.",
    location: "BVC South Campus",
    desc: "Campus tours, meet staff, explore programs!",
    link: ""
  },
  {
    name: "Wellness Wednesday",
    date: "Wed, Mar 11, 2026, 11:00 a.m. – 1:00 p.m.",
    location: "South Campus TransAlta Hall",
    desc: "Student activities & keychain making.",
    link: ""
  },
  {
    name: "Free Tax Clinic (Weekly)",
    date: "Every Wed (Mar 4 – Apr 22), 12:30 p.m. – 3:30 p.m.",
    location: "BVC South Campus – SABVC Office",
    desc: "Get help with your taxes.",
    link: ""
  },
  {
    name: "Puppy Room Event",
    date: "Thu, Apr 9, 2026, 12:00 p.m. – 1:00 p.m.",
    location: "BVC South Campus",
    desc: "Relax with puppies on campus!",
    link: ""
  }
]

let html = ""

events.forEach(e => {
  html += `
  <div class="card">
    <h3>${e.name}</h3>
    <p><b>Date:</b> ${e.date}</p>
    <p><b>Location:</b> ${e.location}</p>
    <p>${e.desc}</p>
  </div>
  `
})

document.getElementById("eventList").innerHTML = html

}

//add course

function addCourse(){

let name = document.getElementById("newCourseName").value.trim()
if(!name) return alert("Enter a course name")

let courses = JSON.parse(localStorage.getItem("courses") || "[]")

courses.push({
    name: name,
    notes: []
})

localStorage.setItem("courses", JSON.stringify(courses))

document.getElementById("newCourseName").value = ""

loadCourses()
}

//load course

function loadCourses(){

let courses = JSON.parse(localStorage.getItem("courses") || "[]")
let html = ""

courses.forEach((course, index) => {

    let notesHtml = ""
    course.notes.forEach((note, i) => {
        notesHtml += `<div class="item">${note} <button class="delete" onclick="deleteNote(${index}, ${i})">Delete</button></div>`
    })

    html += `
    <div class="card">
        <h3 contenteditable="true" onblur="editCourseName(${index}, this.innerText)">${course.name}</h3>

        <input id="noteInput${index}" placeholder="Add a note or reminder">
        <button onclick="addNote(${index})">Add Note</button>

        <div style="margin-top:10px">
            ${notesHtml}
        </div>

        <button class="delete" onclick="deleteCourse(${index})" style="margin-top:10px">Delete Course</button>
    </div>
    `
})

document.getElementById("courseList").innerHTML = html
}

//add note or delete

function addNote(courseIndex){
    let input = document.getElementById(`noteInput${courseIndex}`)
    let note = input.value.trim()
    if(!note) return
    let courses = JSON.parse(localStorage.getItem("courses") || "[]")
    courses[courseIndex].notes.push(note)
    localStorage.setItem("courses", JSON.stringify(courses))
    input.value = ""
    loadCourses()
}

function deleteNote(courseIndex, noteIndex){
    let courses = JSON.parse(localStorage.getItem("courses") || "[]")
    courses[courseIndex].notes.splice(noteIndex, 1)
    localStorage.setItem("courses", JSON.stringify(courses))
    loadCourses()
}

//edit course delete course

function editCourseName(index, newName){
    let courses = JSON.parse(localStorage.getItem("courses") || "[]")
    courses[index].name = newName.trim() || courses[index].name
    localStorage.setItem("courses", JSON.stringify(courses))
    loadCourses()
}

function deleteCourse(index){
    let courses = JSON.parse(localStorage.getItem("courses") || "[]")
    courses.splice(index, 1)
    localStorage.setItem("courses", JSON.stringify(courses))
    loadCourses()
}

function showRegister(){
document.getElementById("loginBox").style.display="none"
document.getElementById("registerBox").style.display="block"
}

function showLogin(){
document.getElementById("loginBox").style.display="block"
document.getElementById("registerBox").style.display="none"
}

function register(){

let name=document.getElementById("regName").value
let email=document.getElementById("regEmail").value
let pass=document.getElementById("regPass").value

let users=JSON.parse(localStorage.getItem("users")||"[]")

users.push({name,email,pass})

localStorage.setItem("users",JSON.stringify(users))

alert("Account created!")

showLogin()

}

function login(){

let email=document.getElementById("loginEmail").value
let pass=document.getElementById("loginPass").value

let users=JSON.parse(localStorage.getItem("users")||"[]")

let user=users.find(u=>u.email===email && u.pass===pass)

if(user){

localStorage.setItem("loggedUser",JSON.stringify(user))

document.getElementById("auth").style.display="none"
document.getElementById("portal").style.display="block"

loadPage("dashboard")

}
else{
alert("Invalid login")
}

}




function logout(){

localStorage.removeItem("loggedUser")

location.reload()

}



//transit

function loadTransit(){

let stop=document.getElementById("stopNumber").value

if(!stop){
alert("Enter a stop number")
return
}

let html=`

<div class="card">

<h3>🚏 Stop ${stop} Live Arrivals</h3>

<iframe
width="100%"
height="400"
style="border:none;border-radius:10px"
src="https://transit55.ca/calgary/map/?stop=${stop}">
</iframe>

</div>

<br>

<div class="card">

<h3>🚆 Calgary CTrain Map (Live)</h3>

<iframe
width="100%"
height="400"
style="border:none;border-radius:10px"
src="https://transit55.ca/calgary/map/">
</iframe>

</div>

`

document.getElementById("transitResults").innerHTML=html

}


function toggleMenu(){

let menu = document.getElementById("mobileMenu")

if(menu.style.display === "block"){
menu.style.display = "none"
}else{
menu.style.display = "block"
}

}


function navigate(page){

loadPage(page)

let menu = document.getElementById("mobileMenu")

menu.style.display = "none"

}


function toggleMenu(){

let menu = document.getElementById("mobileMenu")

if(menu.style.display === "block"){
menu.style.display = "none"
}else{
menu.style.display = "block"
}

}