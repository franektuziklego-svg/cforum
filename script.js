function loadPosts() {
    const posts = JSON.parse(localStorage.getItem("cforum_posts")) || [];
    const container = document.getElementById("posts");
    container.innerHTML = "";

    posts.reverse().forEach(post => {
        const div = document.createElement("div");
        div.className = "post";

        div.innerHTML = `
            <div class="author">${post.author}</div>
            <div>${post.content}</div>
        `;

        container.appendChild(div);
    });
}

function addPost() {
    const author = document.getElementById("author").value.trim();
    const content = document.getElementById("content").value.trim();

    if (!author || !content) {
        alert("Uzupełnij pola!");
        return;
    }

    const posts = JSON.parse(localStorage.getItem("cforum_posts")) || [];

    posts.push({
        author: author,
        content: content,
        date: Date.now()
    });

    localStorage.setItem("cforum_posts", JSON.stringify(posts));

    document.getElementById("author").value = "";
    document.getElementById("content").value = "";

    loadPosts();
}

loadPosts();
