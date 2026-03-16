$(document).ready(() => {
    // Global State
    let currentUser = "User A";

    // Model - Data
    let notes = [
        {
            id: 1,
            text: "User A made this note.",
            author: "User A",
            upvoters: ["User B"], // Keep track of usernames for vote status
            downvoters: []
        }
    ];

    // View code - determines what the user sees
    function renderNotes() {
        // remove all contents from insertion point
        $("#note-container").empty();

        // loop over list of notes
        for (let note of notes) {
            let votes = note.upvoters.length - note.downvoters.length;
            let upvoteStatus = note.upvoters.includes(currentUser);
            let downvoteStatus = note.downvoters.includes(currentUser);
            let isAuthor = (note.author === currentUser);               //strict equality operator, avoids type coercion 

            if (isAuthor) {
                // 1. Author View - only votes shown 
                voteControlsHTML = `<span class="input-group-text fw-semibold">${votes}</span>`;

            } else if (!upvoteStatus && !downvoteStatus) {
                // 2. Not voted view - no votes shown.
                voteControlsHTML = `
                <div class="btn-group">
                    <button class="btn btn-outline-secondary upvote-btn" data-id="${note.id}"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                fill="currentColor" class="bi bi-arrow-up" viewBox="0 0 16 16">
                                <path fill-rule="evenodd"
                                    d="M8 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L7.5 2.707V14.5a.5.5 0 0 0 .5.5" />
                            </svg></button>
                    <button class="btn btn-outline-secondary downvote-btn" data-id="${note.id}"><svg xmlns="http://www.w3.org/2000/svg" width="16"
                                height="16" fill="currentColor" class="bi bi-arrow-down" viewBox="0 0 16 16">
                                <path fill-rule="evenodd"
                                    d="M8 1a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L7.5 13.293V1.5A.5.5 0 0 1 8 1" />
                            </svg></button>
                </div>
                `;

            } else {

                // 3. Has Voted View: shown votes AND up/downvote buttons + status (color)
                let upClass = "";
                let downClass = "";

                if (upvoteStatus) { upClass = "btn-success"; }
                else { upClass = "btn-outline-secondary"; }

                if (downvoteStatus) { downClass = "btn-danger"; }
                else { downClass = "btn-outline-secondary"; }

                voteControlsHTML = `
                <div class="btn-group">
                    <button class="btn upvote-btn ${upClass}" data-id="${note.id}"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                fill="currentColor" class="bi bi-arrow-up" viewBox="0 0 16 16">
                                <path fill-rule="evenodd"
                                    d="M8 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L7.5 2.707V14.5a.5.5 0 0 0 .5.5" />
                            </svg></button>
                    <button class="btn downvote-btn ${downClass}" data-id="${note.id}"><svg xmlns="http://www.w3.org/2000/svg" width="16"
                                height="16" fill="currentColor" class="bi bi-arrow-down" viewBox="0 0 16 16">
                                <path fill-rule="evenodd"
                                    d="M8 1a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L7.5 13.293V1.5A.5.5 0 0 1 8 1" />
                            </svg></button>
                    <span class="input-group-text fw-semibold">${votes}</span>
                </div>
                `;
            }

            let htmlString = `
                <div class="input-group mb-2">
                    <input class="form-control" value="${note.text}" readonly>
                    ${voteControlsHTML}
                    </div>
            `;

            $("#note-container").append(htmlString);
        }
    }

    // Controller - logic
    renderNotes();

    // Switching Users
    $(".dropdown-item").click(function (e) {
        e.preventDefault(); // keeps scroll location

        let clickedUser = $(this).text();     // this gives us the current reference - just clicked

        // Updating model so it is reflected in renderNotes()
        currentUser = clickedUser;

        $("#dropdownMenuButton1").text(`Logged in as ${currentUser}`);

        renderNotes();
    });

    // Adding a Note
    $("#add-note-btn").click(function () {
        // note to be added
        let newNoteText = $("#new-note-input").val();

        // prevent empty notes
        if (newNoteText.trim() == "") {
            return;
        }

        // update model
        let newNote = {
            id: notes.length + 1,
            text: newNoteText,
            author: currentUser,
            upvoters: [],
            downvoters: []
        };
        notes.push(newNote);
        $("#new-note-input").val("");

        renderNotes();

    });

    // Logic for upvotes
    $("#note-container").on("click", ".upvote-btn", function() {
        // Stores ID of note that has just been clicked - this reference
        let clickedId = $(this).data("id");

        let currentNote = notes.find(n => n.id === clickedId);          //inline function for traversing notes

        if (currentUser === currentNote.author){return;}

        if (currentNote.upvoters.includes(currentUser)){                //removes a user from upvoters array if they're already in there.
            currentNote.upvoters = currentNote.upvoters.filter(u => u !== currentUser);   
        }
        else{
            if (currentNote.downvoters.includes(currentUser)){          //removes if they are already in downvoters
                currentNote.downvoters = currentNote.downvoters.filter(u => u !== currentUser);
            }
            currentNote.upvoters.push(currentUser);                     //pushes into upvoters.
        }
        
        renderNotes();
        
    });

    //Logic for downvotes
    $("#note-container").on("click", ".downvote-btn", function() {
        // Stores ID of note that has just been clicked - this reference
        let clickedId = $(this).data("id");

        let currentNote = notes.find(n => n.id === clickedId);          //inline function for traversing notes

        if (currentUser === currentNote.author){return;}

        if (currentNote.downvoters.includes(currentUser)){                //removes a user from upvoters array if they're already in there.
            currentNote.downvoters = currentNote.downvoters.filter(u => u !== currentUser);   
        }
        else{
            if (currentNote.upvoters.includes(currentUser)){          //removes if they are already in downvoters
                currentNote.upvoters = currentNote.upvoters.filter(u => u !== currentUser);
            }
            currentNote.downvoters.push(currentUser);                     //pushes into upvoters.
        }
        
        renderNotes();
        
    });
});