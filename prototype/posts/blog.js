(function () {
    //gets a few elements
    const list = document.getElementById("blogList");
    const overlay = document.getElementById("postOverlay");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");
    const modalClose = document.getElementById("modalClose");
    //safety, not needed
    function escapeAttr(str) {
        return String(str).replace(/"/g, "&quot;");
    }
    function renderList() {
        //if post array is empty, exit.
        //posts are declared globally in posts.js.
        if (!Array.isArray(posts) || posts.length === 0) {
            list.innerHTML = "<p>no posts yet, check back soon!</p>";
            return;
        }
        //gets rid of loading text
        list.innerHTML = "";
        
        posts.forEach(function (post) {

            const card = document.createElement("div");
            card.className = "post-card";
            card.setAttribute("data-id", post.id);
            card.tabIndex = 0;
            //load thumbnail (create placeholder if it doesnt exist.)
            const thumbHtml = post.thumb
                ? '<div class="post-thumb"><img src="' + escapeAttr(post.thumb) + '" alt=""></div>'
                : '<div class="post-thumb post-thumb-empty">no image</div>';

            //create text for card
            card.innerHTML =
                thumbHtml +
                '<div class="post-card-info">' +
                '<span class="post-card-title">' + post.title + "</span>" +
                '<span class="post-card-date">' + post.date + "</span>" +
                "</div>";
            //link openPost function to clicking the post.
            card.addEventListener("click", function () {
                openPost(post);
            });
            //open with enter or space when using tab navigation.
            card.addEventListener("keydown", function (e) {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openPost(post);
                }
            });
            // add card to list
            list.appendChild(card);
        });
    }

    function openPost(post) {
        modalTitle.textContent = post.title;

        let imagesHtml = "";
        if (Array.isArray(post.images) && post.images.length > 0) {
            imagesHtml = '<div class="post-images">';
            post.images.forEach(function (src) {
                imagesHtml += '<img src="' + escapeAttr(src) + '" alt="">';
            });
            imagesHtml += "</div>";
        }

        modalBody.innerHTML =
            '<div class="post-date">' + post.date + "</div>" +
            imagesHtml +
            '<div class="post-text">' + (post.body || "") + "</div>";

        overlay.classList.add("open");
        document.body.classList.add("no-scroll");
    }

    function closePost() {
        overlay.classList.remove("open");
        document.body.classList.remove("no-scroll");
    }

    modalClose.addEventListener("click", closePost);
    overlay.addEventListener("click", function (e) {
        if (e.target === overlay) closePost();
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closePost();
    });

    renderList();
})();
