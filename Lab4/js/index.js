// Color array set up
let noteColors = ["#ff7eb9", "#ff65a3", "#7afcff", "#feff9c", "#fff740"];
let insertionPoint = document.getElementById("js-insert");

let button = document.getElementById("content-button");
button.addEventListener("click", function () {
    let title = document.getElementById("floatingInput").value.trim();
    let content = document.getElementById("contents").value.trim();

    if (!title||!content) return;

    //making array act as a Queue (FIFO) for sequencing colors
    let lastColor = noteColors.shift();          //removing first value from array
    noteColors.push(lastColor);

    const cardElement = `
            <div class="col-md-4">
                <div class="card h-100">
                    <div class="card-body" style="background-color: ${lastColor};">
                        <h5 class="card-title">${title}</h5>
                        <p class="card-text">${content}</p>
                        <button class="btn btn-danger burn-btn"><svg xmlns="http://www.w3.org/2000/svg" width="16"
                                height="16" fill="currentColor" class="bi bi-fire" viewBox="0 0 16 16">
                                <path
                                    d="M8 16c3.314 0 6-2 6-5.5 0-1.5-.5-4-2.5-6 .25 1.5-1.25 2-1.25 2C11 4 9 .5 6 0c.357 2 .5 4-2 6-1.25 1-2 2.729-2 4.5C2 14 4.686 16 8 16m0-1c-1.657 0-3-1-3-2.75 0-.75.25-2 1.25-3C6.125 10 7 10.5 7 10.5c-.375-1.25.5-3.25 2-3.5-.179 1-.25 2 1 3 .625.5 1 1.364 1 2.25C11 14 9.657 15 8 15" />
                            </svg></button>
                    </div>
                </div>
            </div>`;

    insertionPoint.insertAdjacentHTML("beforeend",cardElement);

    //clearing the last entered note
    document.getElementById("floatingInput").value = "";
    document.getElementById("contents").value = "";
})

insertionPoint.addEventListener("click", function (event) {

    if (event.target.closest(".burn-btn")) {
        let cardElement = event.target.closest(".col-md-4");
        cardElement.remove();
    }

});

