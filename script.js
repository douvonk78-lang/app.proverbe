const proverbes = [
    "Qui veut gravir une montagne commence par le bas.",
    "Petit à petit, l’oiseau fait son nid.",
    "Mieux vaut prévenir que guérir.",
    "L’union fait la force.",
    "Après la pluie, le beau temps."
];

const btnProverbe = document.getElementById("btnProverbe");
const proverbeElement = document.getElementById("proverbe");

btnProverbe.addEventListener("click", () => {
    const index = Math.floor(Math.random() * proverbes.length);
    proverbeElement.textContent = proverbes[index];
});