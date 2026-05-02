function likeItem(button) {
    if (button.innerText === "🤍 Like") {
        button.innerText = "❤️ Liked";
        button.style.backgroundColor = "#ff7675";
        button.style.color = "white";
    } else {
        button.innerText = "🤍 Like";
        button.style.backgroundColor = "transparent";
        button.style.color = "#1a1a1a";
    }
}
