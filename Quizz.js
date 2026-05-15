/************************************************
 * SÉLECTION DES ÉLÉMENTS
 ************************************************/
const form = document.querySelector(".form-quizz");
const toutesLesQuestions = document.querySelectorAll(".question-block");
const titreResultat = document.querySelector(".resultats h2");
const aideResultat = document.querySelector(".aide");
const noteResultat = document.querySelector(".note");
// Bonnes réponses (ordre des questions)
const reponses = ['c','a','b','a','c'];
/************************************************
 * ÉVÉNEMENT : VALIDATION DU QUIZ
 ************************************************/
form.addEventListener("submit", (e) => {
    e.preventDefault(); // empêche le rechargement

    let tableauResultats = [];

    // Récupération des réponses
    for(let i = 1; i <= 5; i++){
        const choix = document.querySelector(`input[name="q${i}"]:checked`);
        tableauResultats.push(choix ? choix.value : null);
    }

    verifier(tableauResultats);
});
/************************************************
 * VÉRIFICATION DES RÉPONSES
 ************************************************/
function verifier(resultats){

    let verifTableau = [];

    for(let i = 0; i < reponses.length; i++){
        verifTableau.push(resultats[i] === reponses[i]);
    }

    afficherResultats(verifTableau);
    colorerQuestions(verifTableau);
}
/************************************************
 * AFFICHAGE DU SCORE
 ************************************************/
function afficherResultats(tab){

    const fautes = tab.filter(v => v === false).length;

    titreResultat.innerText = "Résultat du quiz";
    aideResultat.innerText = fautes === 0 ? "Excellent 🎉" : "Regarde les réponses rouges";
    noteResultat.innerText = `${5 - fautes} / 5`;
}
/************************************************
 * COLORATION DES QUESTIONS
 ************************************************/
function colorerQuestions(tab){

    tab.forEach((val, index) => {
        if(val){
            toutesLesQuestions[index].style.background = "lightgreen";
        } else {
            toutesLesQuestions[index].style.background = "#ffb8b8";
            toutesLesQuestions[index].classList.add("echec");

            setTimeout(() => {
                toutesLesQuestions[index].classList.remove("echec");
            }, 500);
        }
    });
}
// Réinitialise la couleur au clic
toutesLesQuestions.forEach(q => {
    q.addEventListener("click", () => {
        q.style.background = "white";
    });
});
