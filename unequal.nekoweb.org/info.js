if ((window.location.hostname === "127.0.0.1") || (window.location.protocol === "file")) {
  console.log("in preview");
} else {
  console.log("in browser");
  (async () => {
    try {
      const request = await fetch(`https://nekoweb.org/api/site/info/unequal.nekoweb.org`);
      const json = await request.json();

      const updated = new Date(json.updated_at).toLocaleDateString();

      document.getElementById("stats").style.backgroundColor = "white";
      document.getElementById("updates").style.backgroundColor = "white";

      document.getElementById("updated").textContent = `${updated}`;
      document.getElementById("visitors").textContent = `${json.views}`;
      document.getElementById("followers").textContent = `${json.followers}`;

    } catch (error) {
      console.error(error);

      document.getElementsByClassName("updates").item(0).style.backgroundColor = lightgrey;
      document.getElementById("updates").style.backgroundColor = "lightgrey";
      document.getElementById("stats").style.backgroundColor = "lightgrey";

      document.getElementById("updated").textContent = `rate limited`;
      document.getElementById("visitors").textContent = `rate limited`;
      document.getElementById("followers").textContent = `rate limited`;
    }
  })();
}

