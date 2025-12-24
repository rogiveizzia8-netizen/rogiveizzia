function like(btn) {
    let span = btn.querySelector("span");
    span.textContent = parseInt(span.textContent) + 1;
}

function ajouterCommentaire() {
    let nom = document.getElementById("nomCommentaire").value;
    let msg = document.getElementById("message").value;

    if (nom === "" || msg === "") return;

    let div = document.createElement("div");
    div.innerHTML = "<strong>" + nom + "</strong><p>" + msg + "</p><hr>";

    document.getElementById("listeCommentaires").appendChild(div);

    document.getElementById("nomCommentaire").value = "";
    document.getElementById("message").value = "";
}

function filtrer(categorie) {
    var produits = document.getElementsByClassName('produit');
    for (var i = 0; i < produits.length; i++) {
        if (categorie === 'tous') {
            produits[i].style.display = 'inline-block';
        } else {
            if (produits[i].classList.contains(categorie)) {
                produits[i].style.display = 'inline-block';
            } else {
                produits[i].style.display = 'none';
            }
        }
    }
}