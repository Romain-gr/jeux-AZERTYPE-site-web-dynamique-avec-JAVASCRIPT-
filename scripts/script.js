/*********************************************************************************
 * 
 * Ce fichier contient toutes les fonctions nécessaires au fonctionnement du jeu. 
 * 
 *********************************************************************************/

/**
 * Cette fonction affiche dans la console le score de l'utilisateur
 * @param {number} score : le score de l'utilisateur
 * @param {number} nbMotsProposes : le nombre de mots proposés à l'utilisateur
 */
function afficherResultat(score, nbMotsProposes) {
    let affichage_score = `
    ${score} / ${nbMotsProposes}
    `
    let scorespan = document.querySelector(".zoneScore span")
    scorespan.innerText = affichage_score
}


function afficherProposition(mot){
    let zone_proposition = document.querySelector(".zoneProposition")
    zone_proposition.innerText = mot
}
/**
 * Cette fonction construit et affiche l'email. 
 * @param {string} nom : le nom du joueur
 * @param {string} email : l'email de la personne avec qui il veut partager son score
 * @param {string} score : le score. 
 */
function afficherEmail(nom, email, score) {
    let mailto = `mailto:${email}?subject=Partage du score Azertype&body=Salut, je suis ${nom} et je viens de réaliser le score ${score} sur le site d'Azertype !`
    location.href = mailto
}

function validerNom(nomTest){
    if (nomTest.length < 2){
        throw new Error (`Le nom ${nomTest} est trop court`)
    }
}

function validerEmail(email){
    let regex = new RegExp("[a-z0-9._-]+@[a-z0-9._-]+\\.[a-z0-9._-]+")
    if(regex.test(email) === false){
        throw new Error(`L'email ${email} n'est pas valide`)
    }
}

function afficherMessageErreur(message){
 
    let spanErreur = document.getElementById("id_erreur")

    if (!spanErreur){
        let popup = document.querySelector(".popup")
        spanErreur = document.createElement("span")
        
        spanErreur.id = "id_erreur"
        popup.append(spanErreur)
    }
    spanErreur.innerText = message
}


function gererFormulaire(score){
    try{
        let nom = document.getElementById("nom").value
        validerNom(nom)

        let mail = document.getElementById("email").value     
        validerEmail(mail)

        afficherEmail(nom,mail,score)
        afficherMessageErreur("")
    } catch (erreur) {
        console.log(erreur)
        afficherMessageErreur(erreur.message)
    }
}

function lancerJeu() {
    // Initialisations
    let score = 0
    let i = 0
    let listeProposition = listeMots

    let bouton_validation = document.getElementById("btnValiderMot")
    let Input_texte = document.getElementById("inputEcriture")

afficherProposition(listeProposition[i])

    let bouton_radio = document.querySelectorAll("input[type=radio]")

    for(let index = 0; index < bouton_radio.length;index++){
        bouton_radio[index].addEventListener("change", (event) =>{
            if (event.target.value === "1"){
                listeProposition = listeMots
            }
            else{
                listeProposition = listePhrases
            }
            afficherProposition(listeProposition[i])
        })
    }
   
    bouton_validation.addEventListener("click", () =>{
        console.log(Input_texte.value)
        console.log(listeProposition[i])
        if (Input_texte.value === listeProposition[i]){
            score++
        }        
        i++
        Input_texte.value = ""
       afficherResultat(score, i) 
        if (i >= listeProposition.length){
            afficherProposition("le jeu est terminé")
            bouton_validation.disabled = true
        }
        else{
            afficherProposition(listeProposition[i])  
        }
    })
     afficherResultat(score, i)

    const form = document.querySelector("form")
    form.addEventListener("submit", (event) =>{
        event.preventDefault()

    let message_score= `${score} / ${i}`
    gererFormulaire(message_score)
    })
}
