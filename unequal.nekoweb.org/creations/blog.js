(function() {
    const postList = document.getElementById("posts");
    const overlay = document.getElementById("postOverlay");
    const closeButton = document.getElementById('uiClose');
    const postTitle = document.getElementById('uiTitle');
    const ui_body = document.getElementById('uiBody');


    postList.innerHTML = '';
    console.log("fart");

    posts.forEach(function(post){
        const card = document.createElement("div");
        card.className = "post-card";

        const thumbHTML = '<div class="post-thumb"><img src="' + post.thumbnail + '"></div>'

        card.innerHTML = thumbHTML + 
        '<div class="post-content">' + 
        '<span class="post-title">' + post.title + '</span>' +
        '<span class = "post-date">' + post.date + '</span>' +
        '</div>'
        postList.appendChild(card);
        card.addEventListener("click", function () {
            openPost(post);
        });
    });

    function openPost(post) {
        postTitle.textContent = post.title;
        ui_body.innerHTML = post.body;
        overlay.classList.add('open');
    }
    function closePost() {
        overlay.classList.remove('open');
        ui_body.innerHTML="";
    }
    closeButton.addEventListener("click", closePost);

})();
