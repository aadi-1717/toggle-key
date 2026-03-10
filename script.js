let notes = JSON.parse(localStorage.getItem("notes")) || [];
const box = document.getElementById("notes");

function save(){
  localStorage.setItem("notes", JSON.stringify(
    [...document.querySelectorAll("textarea")].map(t=>t.value)
  ));
}

function addNote(text=""){
  const d=document.createElement("div");
  d.className="note";
  d.innerHTML=`<textarea oninput="save()">${text}</textarea>
  <br><button onclick="this.parentElement.remove();save()">Delete</button>`;
  box.appendChild(d);
}

notes.forEach(addNote);