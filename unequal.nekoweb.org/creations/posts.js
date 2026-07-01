//
//template
// {
//     title: "",
//     date: "",
//     thumbnail: "",
//     body:`
//     `
// }
//put new posts on top!
const posts = [
    {
        title: "marblehead",
        date: "1 july 2026",
        thumbnail: "https://res.cloudinary.com/ro0fif8z/image/upload/v1782904294/Screenshot_2026-07-01_125913_fnyels.png",
        body:`
        the other day i was watching a documentary on the INTERLOPER ARG.<br>
        there was a video of a made up company's advertisement and they had these cool avatars with marble busts for heads.<br><br>
        i dont really have much experience modelling so i thought it would be fun to give it a try and recreate them in my style.<br>
        this is what i managed to create:<br><br>
        <img src="https://res.cloudinary.com/ro0fif8z/image/upload/v1782904143/Screenshot_2026-07-01_130208_ezwfih.png"
        style="width:50%"><br>
        i think it looks pretty good, obviously the anatomy is quite poor but it is my first try after all.<br><br>
        after making this i imported it into roblox for fun and discovered a feature that lets you automatically rig your models.<br>
        it worked well for my model so i decided to make a little scene. <br><br>
        <img src="https://res.cloudinary.com/ro0fif8z/image/upload/v1782904691/0cd7ebab-b912-4e36-96f5-0ef80ad28fc9.png"
        style="width:80%"><br>
        i imported a bunch of furniture models from polyhaven and decimated the shit out of them in blender.<br>
        i then wrote a simple script that randomly spawns them in and offsets their y position based off a perlin noise map.<br>
        <span style="font-size:12px; margin-left:10px">(good luck reading this)</span><br>
        <img src="https://res.cloudinary.com/ro0fif8z/image/upload/v1782904911/c8f04ad1-e050-4976-9f8f-ee92b49ab56e.png"
        style="width:99%"><br>
        <img src="https://res.cloudinary.com/ro0fif8z/image/upload/v1782905237/5376f6a4-66ad-4750-84d5-a9b9055a8f79.png"
        style="width:99%"><br>
        altogether i think it was fun to learn a bit about blender and just get to make something.<br>
        who knows, maybe i can use it as a placeholder in some future projects.<br><br>
        <a href="https://www.roblox.com/games/89867008676934/trash-heap">link to roblox game</a>
        `
    },
    {
    title: "lidar shader",
    date: "1 july 2026",
    thumbnail: "https://res.cloudinary.com/ro0fif8z/image/upload/v1782904374/shadericon_w9lyw7.png",
    body:`
    during late march, i started working on my first minecraft shader.<br>
    i got the idea when i was watching a video about a guy beating minecraft using lidar and i thought<br><br>

    <b>"why cant i do this with shaders?"</b><br>

    and so i started working on it.<br><br>
    it works in 3 stages: scanning, depth sorting, and rendering.<br><br>
    the scanning works by sampling a random pixel's depth in a certain area (depending on scan shape) and getting its 3D position.<br>
    it then stores this position in an SSBO as a vec4 with the 4th value being its brightness.<br><br>

    the next stage is depth sorting. Using compute shaders, you can render a "depth buffer" that stores the depth of the pixel closest to the camera.<br>
    it does this by reversing the 3D co-ordinate to screen space and using the atomicMin() function to get the minimum value of values that are being stored to the same pixel.<br>
    this in turn creates a depth buffer storing the minimum depth value for each pixel.<br><br>

    the last stage, rendering is done by first converting the 3D co-ordinate into screen space and then checking if its depth 
    is greater than the pixel its trying to render onto in the depth map.<br>
    once the depth check is done, it writes the brightness value to a pixel on the final texture.<br>
    lastly, a barebones fragment shader writes this final texture to the screen.<br><br>

    here's a few screenshots of the shader at work<br><br>

    <img src="https://res.cloudinary.com/ro0fif8z/image/upload/v1782904408/Screenshot_2026-04-01_160645_yrs8yk.png"
    style="width:90%">
    <br><br>
    <img src="https://res.cloudinary.com/ro0fif8z/image/upload/v1782904407/Screenshot_2026-04-01_105645_v3odsd.png"
    style="width:90%">
    <br><br>
    <a href="https://www.curseforge.com/minecraft/shaders/lidar-visualizer">curseforge link</a><br>
    <a href="https://modrinth.com/shader/lidar-visualizer">modrinth link</a>
    `
    },
    {
    title: "made the creations tab!",
    date: "1 july 2026",
    thumbnail: "../Assets/blog/placeholderthumb.jpg",
    body:`
    today i finished up the creation of this wonderful creations tab!<br>
    heres what it looks like on the day of completion. maybe it looks different when you're seeing this?<br><br>
    <img src="https://res.cloudinary.com/ro0fif8z/image/upload/v1782904305/Screenshot_2026-07-01_113038_euoj8s.png"
    style="width:75%">
    <br>
    hopefully i actually update this and dont completely forget about it.
    `
    }
];
