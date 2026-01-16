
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
    tacheHeader.classList.add("tache-header");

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

        
        

    document.getElementById("tache-container").appendChild(divTache);
    
     // 🔹 afficher le numéro de la tâche
    let numeroTache = document.createElement("p");
    numeroTache.textContent = "Tâche n° " + compteurTaches;
    numeroTache.classList.add("numero-tache");

        divTache.appendChild(numeroTache);

        const tacheHeaderClone = tacheHeader.cloneNode(true);
        tacheHeaderClone.prepend(numeroTache);
        
        const tacheBodyClone = tacheBody.cloneNode(true);

        tacheHeaderClone.appendChild(inputTitre.cloneNode(true));
        tacheHeaderClone.appendChild(boutonSup.cloneNode(true));
        tacheHeaderClone.appendChild(collapsebtn.cloneNode(true));

        tacheBodyClone.appendChild(description.cloneNode(true));
        tacheBodyClone.appendChild(priorite.cloneNode(true));
       

        tacheBodyClone.appendChild(deplacer.cloneNode(true));
        tacheBodyClone.appendChild(dateRendu.cloneNode(true));

        tacheBodyClone.appendChild(tacheFooter);

        divTache.appendChild(numeroTache);
        divTache.appendChild(tacheHeaderClone);
        divTache.appendChild(tacheBodyClone);
        
        let boutonSupClone = boutonSup.cloneNode(true);
    

    boutonSupClone.addEventListener("click", function () {
        divTache.remove();
        compteurTaches--;
        compteur.textContent = "Tâche n° " + compteurTaches;
    });

    divTache.appendChild(boutonSupClone);

    // 🔄 mise à jour affichage compteur global
    compteur.textContent = "Tâche n° " + compteurTaches;
});





