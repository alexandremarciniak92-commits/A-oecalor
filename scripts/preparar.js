// Copia o jogo para www/ e aplica os ajustes de celular (não altera o original)
const fs = require("fs");
fs.rmSync("www", { recursive: true, force: true });
fs.mkdirSync("www");
for (const n of ["index.html","termos.html","intro-batalha.mp4","assets","inimigos","itens","mech","pilotos"])
  if (fs.existsSync(n)) fs.cpSync(n, "www/" + n, { recursive: true });

const extra = `<style>
html{-webkit-tap-highlight-color:transparent;overscroll-behavior:none;-webkit-text-size-adjust:100%}
body{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
input,textarea,select{font-size:16px!important}
button,[role="button"]{touch-action:manipulation;user-select:none;-webkit-user-select:none}
</style>
<script>
document.addEventListener("DOMContentLoaded", () => {
  const app = window.Capacitor?.Plugins?.App;
  app?.addListener("backButton", () => {
    if (document.querySelector(".modal-backdrop.open")) return; // fecha só pelo botão do modal
    if (confirm("Sair do Aço & Calor?")) app.exitApp();
  });
});
</script>
</head>`;
let h = fs.readFileSync("www/index.html", "utf8");
h = h.replace(/<meta name="viewport"[^>]*>/, '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">');
h = h.replace("</head>", () => extra);
fs.writeFileSync("www/index.html", h);
console.log("www/ pronto");
