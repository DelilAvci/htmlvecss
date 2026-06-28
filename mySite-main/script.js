// --- TYPEWRITER EFEKTİ ---
const text = "Merhaba, ben Musa.";
let i = 0;
function typeWriter() {
  const elem = document.getElementById("typewriter");
  if (i < text.length && elem) {
    elem.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 100);
  }
}
typeWriter();
