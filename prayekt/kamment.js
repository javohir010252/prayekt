



const vite = document.getElementById("vite");
const bekzat = document.getElementById("bb");
const sumbit = document.getElementById("sumbit");
const input = document.querySelector(".komm");
const div = document.getElementById("div");

const b1 = document.createElement("button");
const b2 = document.createElement("button");

div.appendChild(b1);
div.appendChild(b2);

let like = 0;
let commentCount = 1;

b1.textContent = `❤ ${like}`;
b2.textContent = `🗨 ${commentCount}`;
b1.type = "button";
b2.type = "button";
b1.className = "b1";
b2.className = "b2";




b1.addEventListener("click", () => {
    if (like === 0) {
        like++;
        b1.style.color = "red";
    } else {
        like--;
        b1.style.color = "#000000ff";
    }
    b1.textContent = `❤ ${like}`;
});

b2.addEventListener("click", (e) => {
    e.preventDefault();
    location.href = "./camment.html";
});










vite.addEventListener("click", (e) => {
    e.preventDefault();
    bekzat.style.display = "none";
});

sumbit.addEventListener("click", (e) => {
    e.preventDefault();
    const comment = input.value.trim();
    if (comment) {

        const commentBox = document.createElement("div");
        commentBox.className = "comment-box";

        const date = new Date();
        const timestamp = `${date.getDate()}/${date.getMonth()  +1}/${date.getFullYear()}, ${date.getHours()}:${date.getMinutes()}`;

   
        commentBox.innerHTML = `
            <p><strong>${comment}</strong></p>
            <small>${timestamp}</small>
            <button class="delete-comment">🗑</button>
        `;

        div.appendChild(commentBox);


        commentCount++;
        b2.textContent = `🗨 ${commentCount}`;

     
        input.value = "";

     
        const deleteBtn = commentBox.querySelector(".delete-comment");
        deleteBtn.addEventListener("click", () => {
            commentBox.remove(); 
            commentCount--; 
            b2.textContent = `🗨 ${commentCount}`;
        });
    }
});
