/*
    HOW TO ADD A NEW POST
    ----------------------
    1. copy one of the objects below (the { ... } blocks)
    2. paste it at the TOP of the "posts" array (so newest shows first)
    3. fill in the fields:
        id      -> any unique short string, no spaces (e.g. "post-005")
        title   -> shows in the list and at the top of the post
        date    -> whatever text you want, e.g. "june 2026"
        thumb   -> path to the small preview image used in the list
        images  -> array of full-size image paths shown inside the post.
                   can have 0, 1, or many. leave as [] for no images.
        body    -> the text of the post. you can use basic html here,
                   like <br> for line breaks or <b>bold</b>.
    4. put your images in the ./Assets/blog/ folder (create it if it
       doesn't exist yet) and point thumb/images at them, e.g.
       "./Assets/blog/mydrawing.png"
*/

const posts = [
        {
        id: "post-0043",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: 
        `tried out a new texture brush today, pretty happy with how the shading came out.
         might use this style more often.
         <br><br>
         still gotta figure out the linework though, feels a bit stiff.`
    },
        {
        id: "post-0043",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
        {
        id: "post-0043",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
        {
        id: "post-0043",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
        {
        id: "post-0043",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
        {
        id: "post-0043",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
        {
        id: "post-0043",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
        {
        id: "post-0043",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
        {
        id: "post-0043",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
        {
        id: "post-0043",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
        {
        id: "post-0043",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
        {
        id: "post-0043",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
        {
        id: "post-0043",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
    {
        id: "post-0043",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
    {
        id: "post-04303",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
    {
        id: "post-02303",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
    {
        id: "post-003",
        title: "messing around with a new brush",
        date: "june 2026",
        thumb: "../Assets/blog/placeholder1_thumb.jpg",
        images: [
            "../Assets/blog/placeholder1_full.jpg"
        ],
        body: "tried out a new texture brush today, pretty happy with how the shading came out. might use this style more often.<br><br>still gotta figure out the linework though, feels a bit stiff."
    },
    {
        id: "post-002",
        title: "small roblox prop pack",
        date: "may 2026",
        thumb: "../Assets/blog/placeholder2_thumb.jpg",
        images: [
            "../Assets/blog/placeholder2_full.jpg",
            "../Assets/blog/placeholder2_full2.jpg"
        ],
        body: "made a quick pack of low poly props for the game i'm working on. nothing fancy, just barrels and crates lol."
    },
    {
        id: "post-001",
        title: "first post!!",
        date: "april 2026",
        thumb: "../Assets/blog/placeholder3_thumb.jpg",
        images: [],
        body: "this is the creations page now :3 i'll be posting art and little projects here from now on. thanks for stopping by!"
    }
];
