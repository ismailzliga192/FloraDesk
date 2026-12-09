import { GetPlants ,meteoCity,meteoLitutude} from "./api.js";
import { SearchPlants, FilterPlants, SortPlants } from "./search.js";

GetPlants();

let data = JSON.parse(localStorage.getItem('data'))


const plantss = document.getElementById('plants');

const nom = document.getElementById('nom');
const Scnom = document.getElementById('scientifique');
const categorie = document.getElementById('categorie');
const expo = document.getElementById('exposition');
const Qte = document.getElementById('quantite');
const prix = document.getElementById('prix');
const img = document.getElementById('image');
const add = document.getElementById('btn-ajouter');


export function DisplayPlants(data) {

    data.forEach(plant => {
        const div = document.createElement('div');
        div.className = "product flex flex-col items-center justify-between text-white bg-black m-3 border border-white w-[200px]"
        div.dataset.id = plant.id
        div.innerHTML = ` 
                <div class="bg-[#f7f7f2] text-gray-900 rounded-xl overflow-hidden shadow-md w-full h-full flex flex-col">
                    <div class="relative">
                        <img src="${plant.image}" alt="${plant.name}" class="w-full h-36 object-cover">
                        <span class="absolute top-2 left-2 bg-[#e8efe9] text-gray-700 text-xs px-2 py-0.5 rounded-full border border-gray-300">${plant.category}</span>
                    </div>
                    <div class="p-4 flex flex-col gap-3 flex-1">
                        <div class="flex flex-row justify-between items-start gap-2">
                            <div>
                                <h3 class="font-bold text-base">${plant.name}</h3>
                                <p class="text-sm text-gray-600">${plant.scientificName}</p>
                            </div>
                            <div class="flex flex-row gap-2">
                                <button id="modify" data-action="edit" type="button" class="add-btn open-popout w-9 h-9 rounded-lg bg-green-100 text-green-800 flex items-center justify-center" data-id="${plant.id}">
                                    <svg class="pointer-events-none" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
                                </button>
                                <button id="supprimer" data-action="delete" type="button" class="add-btn w-9 h-9 rounded-lg bg-red-100 text-red-600 flex items-center justify-center" data-id="${plant.id}">
                                    <svg class="pointer-events-none" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                                </button>
                            </div>
                        </div>
                        <div class="flex flex-row justify-between text-sm text-gray-600">
                            <div>
                                <p>Stock disponible</p>
                                <p class="text-black">${plant.quantity} unités</p>
                            </div>
                            <div class="text-right">
                                <p>Prix unitaire</p>
                                <p>${plant.price} DH</p>
                            </div>
                        </div>
                        <div class="flex flex-row justify-between items-end mt-auto">
                            <div class="text-sm text-gray-600">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
                                <p>${plant.watering}</p>
                            </div>
                            ${plant.quantity <= 5 ? '<span class="bg-red-600 text-white text-xs font-semibold px-3 py-0.5 rounded-full">Stock critique</span>' : ''}
                        </div>
                    </div>
                </div>
        `
        plantss.appendChild(div);
    }
    );
}

function affichage() {
    DisplayPlants(data.plants)
}

const modify = document.getElementById('modify');
const mNom = document.getElementById('m-nom');
const mSci = document.getElementById('m-scientifique');
const mCat = document.getElementById('m-categorie');
const mExpo = document.getElementById('m-exposition');
const mQte = document.getElementById('m-quantite');
const mPrix = document.getElementById('m-prix');
const mImage = document.getElementById('m-image');

const mErrNom = document.getElementById('m-err-nom');
const mErrQte = document.getElementById('m-err-quantite');
const mErrPrix = document.getElementById('m-err-prix');
const mErrImage = document.getElementById('m-err-image');
const closeButton = document.getElementById('m-annuler');




function openPopout() {
    modify.classList.remove("hidden");
    modify.classList.add("flex");
}

function closePopout() {
    modify.classList.add("hidden");
    modify.classList.remove("flex");
}

closeButton.addEventListener("click", closePopout);

function AddPlants() {


    add.addEventListener('click', (event => {

        event.preventDefault();
       
          validateform();
       
       
    }))
}

let findId = "";

function ModifyCard() {

        plantss.addEventListener('click', (e) => {
            findId = e.target.dataset.id;

            if (e.target.dataset.action === 'edit') {
                openPopout();
                data.plants.forEach((ele) => {
                    if (e.target.dataset.id === ele.id) {
                        mNom.value = ele.name,
                            mSci.value = ele.scientificName,
                            mCat.value = ele.category,
                            mExpo.value = ele.exposition,
                            mQte.value = ele.quantity,
                            mPrix.value = ele.price,
                            mImage.value = ele.image
                    }

                })

            }
            if (e.target.dataset.action === 'delete') {
                let id = data.plants.findIndex((item) => String(e.target.dataset.id) === String(item.id));
                data.plants.splice(id, 1);
                localStorage.setItem('data', JSON.stringify(data));
                plantss.innerHTML = "";
                DisplayPlants(data.plants);

            }
        })
    
}

function UpdateCard() {
    const save = document.getElementById('m-enregistrer');
    save.addEventListener('click', (event) => {
        const SV = data.plants.findIndex((element) => String(element.id) === String(findId))
        if (SV !== -1) {
            data.plants[SV].name = mNom.value
            data.plants[SV].scientificName = mSci.value
            data.plants[SV].category = mCat.value
            data.plants[SV].exposition = mExpo.value
            data.plants[SV].quantity = mQte.value
            data.plants[SV].price = mPrix.value
            data.plants[SV].image = mImage.value
           
            validateModal();
        }

    })
}

const kpiRefs= document.getElementById('kpi-refs')
function reference(){
    // const R = document.querySelector('#plants')
    const ref = data.plants.length;
    kpiRefs.textContent = ref

}

function Stocks(){
//   let Add = 0;
//   for(let i = 0; i < data.plants.length; i++){
//      Add = Add + Number(data.plants[i].quantity);
//   }
const totalUnites = data.plants.reduce((somme, plant) => {
    return somme + Number(plant.quantity);
}, 0);
  document.getElementById('kpi-qte').textContent = totalUnites;
}

function DH(){
    const totalprice = data.plants.reduce((somme, plant)=>{
        return somme + Number(plant.quantity*plant.price);

    },0)
    document.getElementById('kpi-valeur').textContent = totalprice.toFixed(2);
}
           

const regexNom = /^[A-Za-zÀ-ÿ' -]{2,40}$/;   
const regexQuantite = /^\d+$/;              
const regexPrix = /^\d+(\.\d{1,2})?$/;       
const regexImage = /^(https?:\/\/\S+)?$/; 

function validateModal() {
    
    let Errname =true;
    let Quant = true;
    let Val =true;
    let IMAGES = true;

    if (!regexNom.test(mNom.value.trim())) {
        
         Errname = false;
        mErrNom.textContent = "Nom invalide (2 à 40 lettres).";
    } 

    if (!regexQuantite.test(mQte.value.trim())) {
        mErrQte.textContent = "Quantité invalide (nombre entier).";
        Quant = false;
    } 

    if (!regexPrix.test(mPrix.value.trim())) {
        mErrPrix.textContent = "Prix invalide (ex : 25 ou 25.50).";
        Val = false;
    } 

    if (!regexImage.test(mImage.value.trim())) {
        mErrImage.textContent = "URL invalide (doit commencer par http).";
        IMAGES = false;
    } 

   if (IMAGES === true && Errname === true && Quant ===true && Val === true){
         localStorage.setItem('data', JSON.stringify(data));
            plantss.innerHTML="";
            DisplayPlants(data.plants);
           closePopout();
   }
}

const ErrNom = document.getElementById('err-nom');
const ErrQuantity = document.getElementById('err-quantite');
const EppPrix = document.getElementById('err-prix');
const ErrImage = document.getElementById('err-image');

function validateform() {
    
    let Errname =true;
    let Quant = true;
    let Val =true;
    let IMAGES = true;

    if (!regexNom.test(nom.value.trim())) {
        
         Errname = false;
        ErrNom.textContent = "Nom invalide (2 à 40 lettres).";
    } 

    if (!regexQuantite.test(Qte.value.trim())) {
        ErrQuantity.textContent = "Quantité invalide (nombre entier).";
        Quant = false;
    } 

    if (!regexPrix.test(prix.value.trim())) {
         EppPrix.textContent = "Prix invalide (ex : 25 ou 25.50).";
        Val = false;
    } 

    if (!regexImage.test(img.value.trim())) {
        ErrImage.textContent = "URL invalide (doit commencer par http).";
        IMAGES = false;
    } 

   if (IMAGES === true && Errname === true && Quant ===true && Val === true){
          
        
           const NewPlant = {
            "id": data.plants.length + 1,
            "name": nom.value,
            "scientificName": Scnom.value,
            "category": categorie.value,
            "exposition": expo.value,
            "watering": "Modéré",
            "quantity": Number(Qte.value),
            "price": Number(prix.value),
            "image": img.value
        }
      
        data.plants.unshift(NewPlant);
        plantss.innerHTML = " ";
        localStorage.setItem('data', JSON.stringify(data));
        DisplayPlants(JSON.parse(localStorage.getItem('data')).plants);
   }
}

 function meteoSearch(){
    let ville = document.getElementById('ville');
    let btnMeteo = document.getElementById('btn-meteo');
    let meteoTemp = document.getElementById('meteo-temp');
    let meteoVent = document.getElementById('meteo-vent');
    let meteoPluie = document.getElementById('meteo-pluie');

    btnMeteo.addEventListener('click',async(event)=>{
        let citydata  = await meteoCity(ville.value);
        let latitude = citydata.results[0].latitude
        let longitude = citydata.results[0].longitude
        let datalatitude = await meteoLitutude(latitude,longitude);
        meteoTemp.textContent = datalatitude.current.temperature_2m;
        meteoVent.textContent = datalatitude.current.wind_speed_10m;
        meteoPluie.textContent = datalatitude.current.precipitation


        console.log(datalatitude)
        

        
             
    })
}

FilterPlants();
SearchPlants();
SortPlants();
affichage();
AddPlants();
ModifyCard();
UpdateCard();
reference();
Stocks();
DH();
// validateform();
meteoSearch();

