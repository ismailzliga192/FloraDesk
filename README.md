1. L'arbre DOM
Q1. Qu'est-ce que le DOM ?
Le DOM (Document Object Model) est la représentation du document HTML sous forme d'arbre d'objets. Le navigateur transforme chaque balise en objet JavaScript que l'on peut lire et modifier. Le point d'entrée est l'objet document.
console.log(document.body)
console.log(document.title)
Q2. Quels sont les principaux types de nœuds ?
• Nœud élément (nodeType === 1) : une balise comme <div>.
• Nœud texte (nodeType === 3) : le texte à l'intérieur d'une balise.
• Nœud commentaire (nodeType === 8) : <!-- ... -->.
• Nœud document (nodeType === 9) : la racine de l'arbre.
Q3. Quelle est la différence entre un nœud et un élément ?
Un nœud est n'importe quel objet de l'arbre (élément, texte, commentaire). Un élément est un nœud qui correspond à une balise HTML. Tous les éléments sont des nœuds, mais l'inverse est faux. C'est pourquoi childNodes contient aussi les textes et les retours à la ligne, alors que children ne contient que les éléments.
2. Les sélecteurs
Q4. Quelle est la différence entre getElementById, querySelector et querySelectorAll ?
document.getElementById('list')          // un élément (par id, sans #)
document.querySelector('.card')          // le premier élément qui correspond
document.querySelectorAll('.card')       // tous les éléments (NodeList)
querySelector accepte n'importe quel sélecteur CSS. Il renvoie null si rien ne correspond, il faut donc tester avant d'utiliser le résultat.
Q5. Quelle différence entre NodeList et HTMLCollection ?
• querySelectorAll renvoie une NodeList statique : elle ne se met pas à jour si le DOM change. Elle possède forEach.
• getElementsByClassName et children renvoient une HTMLCollection dynamique : elle se met à jour automatiquement. Elle n'a pas forEach.
Pour utiliser les méthodes de tableau sur l'une ou l'autre :
const cards = [...document.querySelectorAll('.card')]
const items = Array.from(list.children)
Q6. Comment sélectionner avec des sélecteurs CSS avancés ?
document.querySelector('[data-id="3"]')        // par attribut
document.querySelectorAll('ul > li')            // enfants directs
document.querySelector('li:nth-child(2)')       // deuxième li
document.querySelectorAll('input[type="checkbox"]:checked')
3. Traverser les éléments
Q7. Comment naviguer vers le parent et les enfants ?
el.parentElement          // le parent
el.children               // tous les enfants éléments
el.firstElementChild      // premier enfant élément
el.lastElementChild       // dernier enfant élément
Q8. Comment accéder aux frères et sœurs ? Quelle différence avec nextSibling ?
el.nextElementSibling
el.previousElementSibling
nextSibling renvoie n'importe quel nœud suivant, y compris un nœud texte (souvent un simple retour à la ligne). Les versions avec Element ignorent ces nœuds, elles sont donc presque toujours préférables.
Q9. À quoi servent closest() et matches() ?
closest(selector) remonte dans les ancêtres (en partant de l'élément lui-même) et renvoie le premier qui correspond. matches(selector) renvoie true ou false selon que l'élément correspond au sélecteur.
const card = e.target.closest('.product-card')
if (e.target.matches('.delete-btn')) { /* ... */ }
4. Modifier les éléments
Q10. Quelle différence entre textContent, innerText et innerHTML ?
• textContent : lit ou écrit le texte brut, sans interpréter le HTML. Rapide et sûr.
• innerText : similaire, mais tient compte du CSS (ignore les éléments cachés).
• innerHTML : lit ou écrit du HTML. Pratique, mais dangereux si le contenu vient d'un utilisateur (risque de faille XSS).
title.textContent = 'Monstera'
list.innerHTML = '<li>Cactus</li>'
Q11. Comment lire et modifier les attributs ?
img.getAttribute('src')
img.setAttribute('alt', 'Une plante')
img.removeAttribute('draggable')
img.hasAttribute('alt')

// Attributs data-* via dataset
// <div data-plant-id="5">
card.dataset.plantId        // "5" (toujours une chaîne)
card.dataset.plantId = '6'
Les noms data-plant-id deviennent dataset.plantId en camelCase.
Q12. Comment gérer les classes et les styles ?
el.classList.add('active')
el.classList.remove('hidden')
el.classList.toggle('open')
el.classList.contains('active')

el.style.backgroundColor = 'green'   // style en ligne, camelCase
Il est préférable de basculer des classes CSS plutôt que d'écrire directement dans style.
5. Créer et supprimer des éléments
Q13. Comment créer et insérer un élément ?
const li = document.createElement('li')
li.textContent = 'Aloe vera'
li.classList.add('item')
list.append(li)
L'élément n'existe dans la page qu'une fois inséré dans le DOM.
Q14. Quelles sont les méthodes d'insertion et leurs différences ?
parent.append(a, b)       // à la fin, accepte plusieurs nœuds et du texte
parent.prepend(a)         // au début
el.before(a)              // juste avant el
el.after(a)               // juste après el
parent.appendChild(a)     // ancienne méthode : un seul nœud, pas de texte

el.insertAdjacentHTML('beforeend', '<li>Fougère</li>')
Positions de insertAdjacentHTML : beforebegin, afterbegin, beforeend, afterend.
Q15. Comment supprimer, remplacer ou cloner un élément ?
el.remove()                       // supprime l'élément
old.replaceWith(newEl)            // remplace
const copy = el.cloneNode(true)   // true = clone aussi les enfants
parent.replaceChildren()          // vide complètement le parent
Le clone ne copie pas les écouteurs d'événements ajoutés avec addEventListener.
6. Événements et propagation
Q16. Comment écouter et arrêter d'écouter un événement ?
function onClick(e) { console.log(e.type) }

btn.addEventListener('click', onClick)
btn.removeEventListener('click', onClick)   // même référence de fonction obligatoire

btn.addEventListener('click', onClick, { once: true })   // une seule exécution
On ne peut pas retirer une fonction anonyme, car on n'a plus sa référence.
Q17. Comment fonctionne la propagation des événements ?
Un événement passe par trois phases :
1.  Capture : de window vers la cible.
2.  Cible : l'élément qui a déclenché l'événement.
3.  Bouillonnement (bubbling) : de la cible vers window.
Par défaut, addEventListener écoute pendant le bouillonnement. Pour écouter pendant la capture : addEventListener('click', fn, true). Pour stopper la propagation : e.stopPropagation(). Pour empêcher aussi les autres écouteurs du même élément : e.stopImmediatePropagation().
Q18. Qu'est-ce que la délégation d'événements ? Quelle différence entre target et currentTarget ?
La délégation consiste à placer un seul écouteur sur un parent et à profiter du bouillonnement pour traiter les clics des enfants. C'est idéal pour les éléments créés dynamiquement.
grid.addEventListener('click', (e) => {
  const btn = e.target.closest('.delete-btn')
  if (!btn) return
  deletePlant(btn.dataset.id)
})
• e.target : l'élément réellement cliqué (le plus profond).
• e.currentTarget : l'élément sur lequel l'écouteur est attaché (ici grid).
7. Gestion des formulaires
Q19. Comment gérer la soumission d'un formulaire ?
form.addEventListener('submit', (e) => {
  e.preventDefault()   // empêche le rechargement de la page
  const name = form.elements.name.value.trim()
  console.log(name)
})
preventDefault() annule le comportement par défaut du navigateur. Sans lui, la page se recharge.
Q20. Comment récupérer toutes les valeurs avec FormData ? Comment lire une case à cocher ou un select ?
const data = Object.fromEntries(new FormData(form))
// { name: 'Cactus', price: '30' }  (les valeurs sont des chaînes)

checkbox.checked        // true ou false
select.value            // valeur de l'option choisie
select.selectedIndex    // index de l'option choisie
Pense à convertir les nombres : Number(data.price).
Q21. Quelle différence entre les événements input et change ? Comment valider un formulaire ?
• input : se déclenche à chaque modification de la valeur (à chaque frappe).
• change : se déclenche quand la valeur est validée (perte du focus, choix dans un select).
Validation native HTML puis JavaScript :
<input name="price" type="number" min="0" required>
if (!form.checkValidity()) {
  form.reportValidity()   // affiche les messages d'erreur du navigateur
  return
}
input.setCustomValidity('Prix invalide')   // message personnalisé
8. JavaScript moderne (ES6+)
Q22. Quelle différence entre var, let et const ? Qu'apporte la fonction fléchée ?
• var : portée de fonction, hissée (hoisting), à éviter.
• let : portée de bloc, réassignable.
• const : portée de bloc, non réassignable (mais un objet ou tableau const reste modifiable).
const double = (n) => n * 2          // retour implicite
const full = (a, b) => { return a + b }
La fonction fléchée n'a pas son propre this : elle utilise celui du contexte englobant.
Q23. Que sont la déstructuration, les opérateurs spread/rest et les template literals ?
const { name, price = 0 } = plant          // déstructuration d'objet
const [first, ...others] = [1, 2, 3, 4]    // tableau + rest

const copy = [...others, 5]                // spread : étale un tableau
const updated = { ...plant, price: 40 }    // spread : copie un objet

const msg = `${name} coûte ${price} DH`    // template literal
Q24. Que sont les modules, async/await, le chaînage optionnel et ?? ?
// Modules
export async function getPlants() {
  const res = await fetch('./plants.json')
  if (!res.ok) throw new Error('Erreur réseau')
  return res.json()
}
import { getPlants } from './api.js'    // nécessite type="module"

// Chaînage optionnel et coalescence des nuls
const city = user?.address?.city ?? 'Inconnue'
?. évite une erreur si une valeur est null ou undefined. ?? donne une valeur par défaut seulement pour null ou undefined (contrairement à || qui réagit aussi à 0 et '').
9. Méthodes des tableaux
Q25. Comment fonctionnent map, filter et reduce ?
const prices = [10, 20, 30]

prices.map(p => p * 2)                       // [20, 40, 60] : transforme
prices.filter(p => p > 15)                   // [20, 30] : garde certains éléments
prices.reduce((sum, p) => sum + p, 0)        // 60 : réduit à une seule valeur
map et filter renvoient un nouveau tableau sans modifier l'original. Pense à toujours donner une valeur initiale à reduce.
Q26. Comment chercher dans un tableau : find, findIndex, some, every, includes ?
plants.find(p => p.id === 3)          // le premier objet trouvé, sinon undefined
plants.findIndex(p => p.id === 3)     // son index, sinon -1
plants.some(p => p.stock === 0)       // true si au moins un correspond
plants.every(p => p.price > 0)        // true si tous correspondent
[1, 2, 3].includes(2)                 // true
Q27. Quelle différence entre slice et splice ? Comment trier correctement avec sort ?
arr.slice(1, 3)          // copie les index 1 et 2, ne modifie pas arr
arr.splice(1, 2)         // supprime 2 éléments à partir de l'index 1, MODIFIE arr
arr.splice(1, 0, 'x')    // insère 'x' à l'index 1
sort modifie le tableau d'origine et trie par défaut en texte. Pour des nombres, il faut une fonction de comparaison :
[10, 2, 33].sort()                // [10, 2, 33] (tri alphabétique : faux)
[10, 2, 33].sort((a, b) => a - b) // [2, 10, 33]
plants.toSorted((a, b) => a.price - b.price)  // version non destructive (ES2023)
Pour trier du texte avec accents : a.name.localeCompare(b.name).
10. Méthodes des objets
Q28. Comment utiliser Object.keys, Object.values et Object.entries ?
const plant = { name: 'Cactus', price: 30 }

Object.keys(plant)      // ['name', 'price']
Object.values(plant)    // ['Cactus', 30]
Object.entries(plant)   // [['name', 'Cactus'], ['price', 30]]

for (const [key, value] of Object.entries(plant)) {
  console.log(key, value)
}
Q29. Comment copier un objet ? Quelle différence entre copie superficielle et profonde ?
const a = { ...plant }                  // copie superficielle (spread)
const b = Object.assign({}, plant)      // copie superficielle
const c = structuredClone(plant)        // copie profonde
Une copie superficielle recopie les valeurs de premier niveau, mais les objets imbriqués restent partagés par référence. Modifier a.tags.push('x') modifierait aussi plant.tags. structuredClone copie tout, y compris les niveaux imbriqués.
Q30. À quoi servent Object.fromEntries, Object.freeze et Object.hasOwn ?
// fromEntries : l'inverse de entries
Object.fromEntries([['a', 1], ['b', 2]])   // { a: 1, b: 2 }

// freeze : empêche toute modification (superficielle)
const config = Object.freeze({ currency: 'DH' })
config.currency = 'EUR'    // ignoré (erreur en mode strict)

// hasOwn : vérifie qu'une propriété appartient à l'objet lui-même
Object.hasOwn(plant, 'price')   // true
'price' in plant                // true aussi, mais inclut les propriétés héritées