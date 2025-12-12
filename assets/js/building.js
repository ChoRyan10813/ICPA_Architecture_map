// assets/js/building.js

// Get building id from ?id=...
const params = new URLSearchParams(window.location.search);
const buildingId = params.get("id");

if (!buildingId) {
  document.getElementById("building-name").textContent =
    "Invalid or missing building ID.";
} else {
  fetch("data/locations.json")
    .then(res => res.json())
    .then(locations => {
      const building = locations.find(b => b.id === buildingId);

      if (!building) {
        document.getElementById("building-name").textContent =
          "Building not found.";
        return;
      }

      // Fill top meta info
      document.getElementById("building-name").textContent = building.name;
      document.getElementById("building-city").textContent = building.city || "";

      const container = document.getElementById("detail-grid");
      container.innerHTML = ""; // clear just in case

      const sections = building.sections || [];

      sections.forEach((section, index) => {
        // Last one (index === 3): full-width text, no image
        if (index === 3) {
          const row = document.createElement("div");
          row.className = "detail-row full-width";

          const textDiv = document.createElement("div");
          textDiv.className = "detail-text";

          const titleEl = document.createElement("h4");
          titleEl.textContent = section.title;

          const bodyEl = document.createElement("p");
          bodyEl.textContent = section.text || "";

          textDiv.appendChild(titleEl);
          textDiv.appendChild(bodyEl);
          row.appendChild(textDiv);
          container.appendChild(row);
          return;
        }

        // Rows 0,1,2: image + text with alternating layout
        const row = document.createElement("div");
        // index 0,2: normal (image left, text right)
        // index 1: reverse (text left, image right)
        const isReverse = index === 1;
        row.className = "detail-row" + (isReverse ? " reverse" : "");

        // image block
        const imageDiv = document.createElement("div");
        imageDiv.className = "detail-image";

        if (section.image) {
          const imgEl = document.createElement("img");
          imgEl.src = section.image;
          imgEl.alt = section.title || building.name;
          imageDiv.appendChild(imgEl);
        }

        // text block
        const textDiv = document.createElement("div");
        textDiv.className = "detail-text";

        const titleEl = document.createElement("h4");
        titleEl.textContent = section.title;

        const bodyEl = document.createElement("p");
        bodyEl.textContent = section.text || "";

        textDiv.appendChild(titleEl);
        textDiv.appendChild(bodyEl);

        // add children in order depending on reverse
        if (isReverse) {
          row.appendChild(textDiv);
          row.appendChild(imageDiv);
        } else {
          row.appendChild(imageDiv);
          row.appendChild(textDiv);
        }

        container.appendChild(row);
      });
    })
    .catch(err => {
      console.error("Error loading building data:", err);
      document.getElementById("building-name").textContent =
        "Error loading building data.";
    });
}
