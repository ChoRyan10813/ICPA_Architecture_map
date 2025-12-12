// 지도 초기화
const map = L.map("map").setView([36.5, 127.5], 7);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
}).addTo(map);

// 색상 팔레트 (장소마다 색 다르게)
const colorMap = {
  "Seoul Memorial Park": "#4A90E2",
  "Soswaewon Garden": "#7F8C8D",
  "Supungseok Museum (Water · Wind · Stone Museums)": "#A99274"
};

// 커스텀 아이콘 생성 함수
function createColoredMarker(color) {
  const svgMarker = `
    <svg width="28" height="28" viewBox="0 0 24 24" fill="${color}" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10" />
    </svg>
  `;

  return L.divIcon({
    html: svgMarker,
    className: "custom-marker",
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

// ✅ JSON 파일 경로 고쳐진 곳!
fetch("data/locations.json")
  .then((response) => response.json())
  .then((locations) => {
    locations.forEach((location) => {
      const color = colorMap[location.name] || "#4A90E2";

      const marker = L.marker([location.lat, location.lng], {
        icon: createColoredMarker(color),
      }).addTo(map);

      // 라벨: 항상 보이게 표시
      marker.bindTooltip(location.name, {
        permanent: true,
        direction: "top",
        offset: [0, -10],
        className: "marker-label",
      });

      // 클릭 시 상세 페이지 이동
      marker.on("click", () => {
        window.location.href = `building.html?id=${location.id}`;
      });
    });
  })
  .catch((err) => console.error("Error loading locations.json", err));
