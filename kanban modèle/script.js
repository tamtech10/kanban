
// creation du contenaire de la tache
let divTache = document.createElement("div");
divTache.setAttribute("id","divTache");
 
let compteurTaches = 0;

let button = document.getElementById("ajouter-a-faire");
button.addEventListener('click', function () {
    compteurTaches++; // ➕ on augmente le nombre

    let divTache = document.createElement("div");
    
    divTache.classList.add("divTache");
    divTache.setAttribute("data-id", compteurTaches);


    let compteur = document.createElement("p");
        compteur.setAttribute("id","nbTache");
        compteur.textContent= "Tache n° ";

    let tacheHeader = document.createElement("div");
    tacheHeader.setAttribute("id","tacheHeader");
    tacheHeader.setAttribute("class","tache-header");

        let inputTitre= document.createElement("input");
        inputTitre.setAttribute("id","titre");
        inputTitre.setAttribute("type","text");
        inputTitre.setAttribute("placeholder","Titre");

        let collapsebtn = document.createElement("button");
        collapsebtn.classList.add("collapse-btn");
        collapsebtn.textContent = "▾";

    let tacheBody = document.createElement("div");
    tacheBody.setAttribute("id","tacheBody");
    tacheBody.setAttribute("class","tacheBody");    

    let tacheFooter = document.createElement("div");
    tacheFooter.classList.add("tache-footer");

        let description = document.createElement("textarea");
        description.setAttribute("id","description");
        description.setAttribute("placeholder","description");

        let priorite = document.createElement("select");
        priorite.setAttribute("id","priorite")
        let optionPriorite = [
            {value:"", text:"Priorité"},
            { value:"1", text:"priorite 1"},
            { value:"2", text:"priorite 2"},
            { value:"3", text:"priorite 3"}
        ];

        optionPriorite.forEach((opt=>{
            let option = document.createElement("option");
            option.value= opt.value;
            option.textContent= opt.text;
            priorite.appendChild(option);
        }));
        
        let deplacer = document.createElement("select");
        deplacer.setAttribute("id","deplacer");

        let optionDeplacer = [
            {value:"", text:"Deplacer"},
            { value:"1", text:"A faire"},
            { value:"2", text:"En cours"},
            { value:"3", text:"Terminer"}
        ];

        optionDeplacer .forEach((opt=>{
            let option = document.createElement("option");
            option.value= opt.value;
            option.textContent= opt.text;
            deplacer.appendChild(option);

        }));
        
        let boutonSup = document.createElement("button");
        boutonSup.setAttribute("id","boutonSup");
        boutonSup.textContent = "x";

        let dateRendu = document.createElement("input");
        dateRendu.setAttribute("id","dateRendu");
        dateRendu.setAttribute("type","date");

        let deplacerClone = deplacer.cloneNode(true);
        let prioriteClone = priorite.cloneNode(true);
        let boutonSupClone = boutonSup.cloneNode(true);
        let collapsebtnClone = collapsebtn.cloneNode(true);

        deplacerClone = document.createElement("select");
        deplacerClone.setAttribute("id", "deplacer");

    document.getElementById("tache-container").appendChild(divTache);
    
     // afficher le numéro de la tâche
    let numeroTache = document.createElement("p");
    numeroTache.setAttribute("class","numero-tache");
    numeroTache.textContent = "Tâche n° " + compteurTaches;


        divTache.appendChild(numeroTache);

        const tacheHeaderClone = tacheHeader.cloneNode(true);
        tacheHeaderClone.prepend(numeroTache);

        const tacheBodyClone = tacheBody.cloneNode(true);        

        tacheHeaderClone.appendChild(inputTitre.cloneNode(true));
        tacheHeaderClone.appendChild(boutonSup.cloneNode(true));
        tacheHeaderClone.appendChild(collapsebtnClone);

        tacheBodyClone.appendChild(description.cloneNode(true));
        tacheBodyClone.appendChild(prioriteClone);
        
        tacheBodyClone.appendChild(deplacerClone);        
        tacheBodyClone.appendChild(dateRendu.cloneNode(true));

        tacheBodyClone.appendChild(tacheFooter);

        divTache.appendChild(numeroTache);
        divTache.appendChild(tacheHeaderClone);
        divTache.appendChild(tacheBodyClone);

        boutonSupClone.addEventListener("click", function () {
        divTache.remove();
        compteurTaches--;
        compteur.textContent = "Tâche n° " + compteurTaches;
    });

    divTache.appendChild(boutonSupClone);

    // mise à jour affichage compteur global
    compteur.textContent = "Tâche n° " + compteurTaches;

    //  écouteur pour déplacer la tâche (TOUT dans cette fonction)
    deplacerClone.addEventListener("change", function() {
        let val = deplacerClone.value;

        if(val === "1") document.getElementById("tache-container").appendChild(divTache);
        else if(val === "2") document.getElementById("enCours").appendChild(divTache);
        else if(val === "3") document.getElementById("terminee").appendChild(divTache);

        // TRÈS IMPORTANT : mettre à jour les options APRÈS déplacement
        mettreAJourOptionsDeplacer(deplacerClone, divTache.parentElement);

        deplacerClone.value = "";
    }); 

    //mettre à jour le select deplacer
    mettreAJourOptionsDeplacer(deplacerClone, divTache.parentElement);
function mettreAJourOptionsDeplacer(select, colonneActuelle) {
    select.innerHTML = ""; // on vide le select

    let options = [];

    if (colonneActuelle.id === "tache-container") {
        options = [
            { value: "2", text: "En cours" },
            { value: "3", text: "Terminer" }
        ];
    }
    else if (colonneActuelle.id === "enCours") {
        options = [
            { value: "1", text: "À faire" },
            { value: "3", text: "Terminer" }
        ];
    }
    else if (colonneActuelle.id === "terminee") {
        options = [
            { value: "1", text: "À faire" },
            { value: "2", text: "En cours" }
        ];
    }

    // Option par défaut
    let defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Déplacer";
    defaultOption.selected = true;
    select.appendChild(defaultOption);

    // Ajouter les vraies options
    options.forEach(opt => {
        let option = document.createElement("option");
        option.value = opt.value;
        option.textContent = opt.text;
        select.appendChild(option);
    });
}
    
    // Listener pour trier divTache quand la priorité change
    prioriteClone.addEventListener("change", function() {
        // récupérer la colonne actuelle de la tâche
        let colonne = divTache.parentElement; // divTache.parentElement = colonne actuelle

        // trier toutes les tâches de la colonne
        let taches = Array.from(colonne.querySelectorAll(".divTache"));

        taches.sort((a, b) => {
        // priorité
        let prioA = parseInt(a.querySelector("select#priorite").value) || 4;//on le met en dernier si on ne lui attribu pas de priorité
        let prioB = parseInt(b.querySelector("select#priorite").value) || 4;//je selecte le select avec l id "priorite"

        if (prioA !== prioB) {
            return prioA - prioB; //   si + a>b a en premier
        }

        //  si même priorité, on trie par date de rendu
        let dateA = a.querySelector("input[type='date']").value;
        let dateB = b.querySelector("input[type='date']").value;

        if (!dateA) return 1; // si pas de date, mettre en fin
        if (!dateB) return -1;

        return new Date(dateA) - new Date(dateB); // dates plus anciennes en premier

        /*new Date(dateA) convertit la valeur de l’input (YYYY-MM-DD) en objet Date.

        new Date(dateA) - new Date(dateB) →

        Résultat < 0 → a avant b

        Résultat > 0 → b avant a*/
    });
    // remettre les tâches triées dans la colonne
        taches.forEach(t => colonne.appendChild(t));
    });

    collapsebtnClone.addEventListener("click", function () {
    tacheBodyClone.classList.toggle("open");
    console.log("avion")
  });

});

//chercher une tache

document.getElementById("chercher-btn").addEventListener("click", function () {

    //on recupere le titre à chercher
    let texteRecherche = document.getElementById("input-txt").value.toLowerCase(); 

    // on récupere ttes les taches créees
    let toutesLesTaches = document.querySelectorAll(".divTache");

    //on parcours tte les taches 
    toutesLesTaches.forEach(function (tache) {

        // Récupérer le titre DANS chaque tâche
        let titre = tache.querySelector("input[type='text']").value.toLowerCase();
        //on compare le titre chercher au autres
        if (titre.includes(texteRecherche)) {
            tache.style.display = "block";   // si le bon on l affiche
        } else {
            tache.style.display = "none";    // sinon on la affiche pas 
        }
    });

});

    