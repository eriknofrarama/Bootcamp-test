// Data siswa
const students = [
  { name: "Andi", score: 85 },
  { name: "Budi", score: 72 },
  { name: "Cici", score: 90 },
  { name: "Doni", score: 60},
  { name: "Eka", score: 75 }
];

// Case 1: Sorting
const sorted = [...students].sort((a, b) => b.score - a.score);

console.log("=== Ranking ===");
sorted.forEach((s, i) => {
  console.log(`${i + 1}. ${s.name} - ${s.score}`);
});

// Case 2: Rata-rata
let total = 0;
students.forEach(s => total += s.score);

const avg = total / students.length;
console.log("\nRata-rata:", avg);

// Case 3: Di atas rata-rata
console.log("\nDi atas rata-rata:");
students
  .filter(s => s.score > avg)
  .forEach(s => console.log(s.name));

// Case 4: Grade
function getGrade(score) {
  if (score >= 85) return "A";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  return "D";
}

console.log("\n=== Grade ===");
students.forEach(s => {
  console.log(`${s.name} - ${s.score} (${getGrade(s.score)})`);
});