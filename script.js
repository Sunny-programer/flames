function calculateFlames() {

    let name1 = document.getElementById("name1").value.toLowerCase();
    let name2 = document.getElementById("name2").value.toLowerCase();

    let flames = ["Friends", "Love", "Affection", "Marriage", "Enemy", "Sister"];

    let count = name1.length + name2.length;

    let index = count % 6;

    if (index == 0) {
        index = 5;
    } else {
        index = index - 1;
    }

    document.getElementById("result").innerText =
        "Result: " + flames[index];
}