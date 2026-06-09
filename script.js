const button = document.querySelector("button");

button.addEventListener("click", function () {

    let bookName = document.getElementById("bookName").value;
    let totalPages = Number(document.getElementById("totalPages").value);
    let pagesRead = Number(document.getElementById("pagesRead").value);

    if (bookName === "" || totalPages <= 0 || pagesRead < 0) {
        alert("Please enter valid details");
        return;
    }

    if (pagesRead > totalPages) {
        alert("Pages read cannot exceed total pages");
        return;
    }

    let percentage = (pagesRead / totalPages) * 100;
    let remainingPages = totalPages - pagesRead;

    document.getElementById("bookDisplay").innerText = "📖 " + bookName;

    document.getElementById("percentage").innerText =
        percentage.toFixed(0) + "% Completed";

    document.getElementById("remaining").innerText =
        remainingPages + " pages remaining";

    document.getElementById("progress").style.width =
        percentage + "%";

    if (percentage < 25) {
        document.getElementById("message").innerText =
            "Great start! Keep turning pages.";
    }

    else if (percentage < 50) {
        document.getElementById("message").innerText =
            "You're building momentum.";
    }

    else if (percentage < 75) {
        document.getElementById("message").innerText =
            "More than halfway there!";
    }

    else if (percentage < 100) {
        document.getElementById("message").innerText =
            "The finish line is in sight.";
    }

    else {
        document.getElementById("message").innerText =
            "🎉 Congratulations! Book completed.";
    }

});