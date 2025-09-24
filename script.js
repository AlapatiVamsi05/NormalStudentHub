if (localStorage.getItem("loggedinUserid")) {
    document.querySelector("#logbtn").textContent = "logout"
}

document.querySelector("#logbtn").addEventListener("click", () => {
    if (localStorage.getItem("loggedinUserid")) {
        localStorage.clear("loggedinUserid")
        alert("loggedout")
        window.location.href = `index.html`
    } else {
        window.location.href = `login.html`
    }
})

function renderPosts() {
    document.querySelector("#mapContainer").innerHTML = ""
    document.querySelector("#repoContainer").innerHTML = ""
    fetch("posts.json")
        .then(res => res.json())
        .then(posts => {
            let postContainer = document.querySelector("#postContainer");
            postContainer.innerHTML = "";
            posts.forEach(post => {
                let postDiv = document.createElement("div");
                postDiv.className = "postDiv"

                let titleDiv = document.createElement("h2");
                titleDiv.textContent = post.title;
                postDiv.appendChild(titleDiv);

                let contentDiv = document.createElement("p");
                contentDiv.textContent = post.content;
                postDiv.appendChild(contentDiv);

                let metaDiv = document.createElement("small");
                metaDiv.textContent = `Posted by ${post.author} on ${new Date(post.createdAt).toLocaleString()}`;
                metaDiv.className = "metaDiv"
                postDiv.appendChild(metaDiv);

                if (post.comments && post.comments.length > 0) {
                    let commentsDiv = document.createElement("div");
                    commentsDiv.classList.add("comments");
                    commentsDiv.style.display = "none";

                    post.comments.forEach(comment => {
                        let commentDiv = document.createElement("p");
                        commentDiv.innerHTML = `<strong>${comment.user}</strong>: ${comment.comment} <br><small>${new Date(comment.createdAt).toLocaleString()}</small>`;
                        commentsDiv.appendChild(commentDiv);
                    });

                    let toggleBtn = document.createElement("button");
                    toggleBtn.textContent = "See Comments";
                    toggleBtn.addEventListener("click", () => {
                        if (commentsDiv.style.display === "none") {
                            commentsDiv.style.display = "block";
                            toggleBtn.textContent = "Hide Comments";
                        } else {
                            commentsDiv.style.display = "none";
                            toggleBtn.textContent = "See Comments";
                        }
                    });

                    postDiv.appendChild(toggleBtn);
                    postDiv.appendChild(commentsDiv);
                }

                postContainer.appendChild(postDiv);
            });
        })
}


function renderMaps() {
    document.querySelector("#postContainer").innerHTML = "";
    document.querySelector("#repoContainer").innerHTML = "";

    let mapContainer = document.querySelector("#mapContainer");
    mapContainer.innerHTML = "";

    let roadmap = {
        "title": "DSA: Beginner to Advanced",
        "Maps": "https://codolio.com/question-tracker/sheet/strivers-a2z-dsa-sheet",
        "image": "https://tse2.mm.bing.net/th/id/OIP.Nu0wl0fzW9pMc-LqcP-XxgHaHa?pid=Api&P=0&h=180",
        "desc": "A structured roadmap for mastering Data Structures and Algorithms from scratch to advanced topics, using Striver's A2Z DSA Sheet."
    };

    let roadmapDiv = document.createElement("div");
    roadmapDiv.className = "roadmapDiv";

    let img = document.createElement("img");
    img.src = roadmap.image;
    img.alt = roadmap.title;
    img.style.width = "100px";
    img.style.height = "100px";
    img.style.borderRadius = "10px";
    roadmapDiv.appendChild(img);

    let title = document.createElement("h3");
    title.textContent = roadmap.title;
    roadmapDiv.appendChild(title);

    let desc = document.createElement("p");
    desc.textContent = roadmap.desc;
    desc.style.fontSize = "14px";
    desc.style.color = "#555";
    roadmapDiv.appendChild(desc);

    let link = document.createElement("a");
    link.href = roadmap.Maps;
    link.textContent = "View Roadmap";
    link.target = "_blank";
    roadmapDiv.appendChild(link);

    mapContainer.appendChild(roadmapDiv);
}


function renderRepos() {
    document.querySelector("#postContainer").innerHTML = "";
    document.querySelector("#mapContainer").innerHTML = "";

    let repoContainer = document.querySelector("#repoContainer");
    repoContainer.innerHTML = "";
    let repo = {
        "title": "Python Sorted Collections",
        "link": "https://github.com/grantjenks/python-sortedcollections",
        "image": "https://avatars.githubusercontent.com/u/111309283?s=280&v=4",
        "desc": "Python Sorted Collections is a library that provides sorted list, dict, and set data types. It maintains order efficiently, making it super handy for tasks where you need sorted sequences without manually sorting again and again."
    };

    let repoDiv = document.createElement("div");
    repoDiv.className = "repoDiv";

    let img = document.createElement("img");
    img.src = repo.image;
    img.alt = repo.title;
    img.style.width = "100px";
    img.style.height = "100px";
    img.style.borderRadius = "10px";
    repoDiv.appendChild(img);

    let title = document.createElement("h3");
    title.textContent = repo.title;
    repoDiv.appendChild(title);

    let desc = document.createElement("p");
    desc.textContent = repo.desc;
    repoDiv.appendChild(desc);

    let link = document.createElement("a");
    link.href = repo.link;
    link.textContent = "View Repository";
    link.target = "_blank";
    repoDiv.appendChild(link);

    repoContainer.appendChild(repoDiv);
}


renderPosts();
