function calculateScore() {

    let sleep = parseFloat(document.getElementById("sleep").value) || 0;
    let study = parseFloat(document.getElementById("study").value) || 0;
    let exercise = parseFloat(document.getElementById("exercise").value) || 0;
    let water = parseFloat(document.getElementById("water").value) || 0;
    let screen = parseFloat(document.getElementById("screen").value) || 0;
    let completed = parseFloat(document.getElementById("completed").value) || 0;
    let planned = parseFloat(document.getElementById("planned").value) || 0;

    let score = 0;

    
    if (sleep >= 7 && sleep <= 9)
        score += 20;
    else if (sleep >= 6)
        score += 10;

    // Study (20 Marks)
    if (study >= 5)
        score += 20;
    else
        score += study * 4;

    // Exercise (15 Marks)
    if (exercise >= 30)
        score += 15;
    else
        score += exercise / 2;

    // Water Intake (15 Marks)
    if (water >= 2.5)
        score += 15;
    else
        score += water * 6;

    // Screen Time (10 Marks)
    if (screen <= 3)
        score += 10;
    else if (screen <= 5)
        score += 5;

    // Completed Tasks (20 Marks)
    if (planned > 0) {
        score += (completed / planned) * 20;
    }

    // Maximum Score = 100
    score = Math.min(Math.round(score), 100);

    document.getElementById("score").innerHTML = score + "%";
    document.getElementById("progressBar").style.width = score + "%";

    let level = document.getElementById("level");
    let tips = document.getElementById("tips");

    // Clear Previous Suggestions
    tips.innerHTML = "";

    if (score >= 85) {

        level.innerHTML = "Excellent 😊";
        level.style.background = "green";

        addTip("Amazing! Keep following this routine.");
        addTip("Maintain consistency every day.");
        addTip("You're highly productive.");

    }

    else if (score >= 70) {

        level.innerHTML = "Good 👍";
        level.style.background = "#2E8B57";

        addTip("You're doing well.");
        addTip("Try reducing distractions.");
        addTip("Increase exercise a little.");

    }

    else if (score >= 50) {

        level.innerHTML = "Average 😐";
        level.style.background = "#8B6B00";

        addTip("Sleep should be around 7–9 hours.");
        addTip("Study at least 4–5 hours.");
        addTip("Reduce screen time if possible.");

    }

    else {

        level.innerHTML = "Poor 😔";
        level.style.background = "crimson";

        addTip("Complete more planned tasks.");
        addTip("Drink enough water.");
        addTip("Exercise daily.");
        addTip("Avoid excessive screen time.");

    }

}

function addTip(text) {

    let li = document.createElement("li");
    li.innerHTML = text;

    document.getElementById("tips").appendChild(li);

}

function resetForm() {

    document.getElementById("sleep").value = "";
    document.getElementById("study").value = "";
    document.getElementById("exercise").value = "";
    document.getElementById("water").value = "";
    document.getElementById("screen").value = "";
    document.getElementById("completed").value = "";
    document.getElementById("planned").value = "";

    document.getElementById("score").innerHTML = "0%";
    document.getElementById("progressBar").style.width = "0%";

    document.getElementById("level").innerHTML = "--";
    document.getElementById("level").style.background = "#7d6608";

    document.getElementById("tips").innerHTML =
        "<li>Enter your daily data to receive suggestions.</li>";

}