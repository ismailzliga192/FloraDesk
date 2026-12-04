import { GetPlants } from "./api.js";
import { DisplayPlants  } from "./main.js";

let data = JSON.parse(localStorage.getItem('data'))
const search = document.getElementById('recherche');
const filter = document.getElementById('filtre');
const plants = document.getElementById('plants');
const plantss = document.getElementById('plants');
const triage = document.getElementById('tri');

export async function SearchPlants() {
   
    search.addEventListener('input', (e) => {
        const value = search.value.toLowerCase();
        const plt_fitre = data.plants.filter(element => element.name.toLowerCase().includes(value))

        plants.innerHTML = '';

        plt_fitre.forEach(element => {
            const card = document.createElement('div');
            card.className = "product flex flex-col items-center justify-between text-white bg-black m-3 border border-white w-[200px]"
            card.dataset.id = element.id
                    card.innerHTML =` 
                <div class="bg-[#f7f7f2] text-gray-900 rounded-xl overflow-hidden shadow-md w-full h-full flex flex-col">
                    <div class="relative">
                        <img src="${element.image}" alt="${element.name}" class="w-full h-36 object-cover">
                        <span class="absolute top-2 left-2 bg-[#e8efe9] text-gray-700 text-xs px-2 py-0.5 rounded-full border border-gray-300">${element.category}</span>
                    </div>
                    <div class="p-4 flex flex-col gap-3 flex-1">
                        <div class="flex flex-row justify-between items-start gap-2">
                            <div>
                                <h3 class="font-bold text-base">${element.name}</h3>
                                <p class="text-sm text-gray-600">${element.scientificName}</p>
                            </div>
                            <div class="flex flex-row gap-2">
                                <button type="button" data-action="edit" class="add-btn open-popout w-9 h-9 rounded-lg bg-green-100 text-green-800 flex items-center justify-center" data-id="${element.id}">
                                    <svg class="pointer-events-none" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
                                </button>
                                <button type="button" data-action="delete" class="add-btn w-9 h-9 rounded-lg bg-red-100 text-red-600 flex items-center justify-center" data-id="${element.id}">
                                    <svg class="pointer-events-none" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                                </button>
                            </div>
                        </div>
                        <div class="flex flex-row justify-between text-sm text-gray-600">
                            <div>
                                <p>Stock disponible</p>
                                <p>${element.quantity} unités</p>
                            </div>
                            <div class="text-right">
                                <p>Prix unitaire</p>
                                <p>${element.price} DH</p>
                            </div>
                        </div>
                        <div class="flex flex-row justify-between items-end mt-auto">
                            <div class="text-sm text-gray-600">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
                                <p>${element.watering}</p>
                            </div>
                            ${element.quantity <= 5 ? '<span class="bg-red-600 text-white text-xs font-semibold px-3 py-0.5 rounded-full">Stock critique</span>' : ''}
                        </div>
                    </div>
                </div>
        `;
            plants.appendChild(card)
        })
    })

}


export async function FilterPlants(){
    filter.addEventListener('click',(event) =>{
       const filtered = data.plants.filter(element => element.category === event.target.value);
       if(event.target.value === 'default'){
        plantss.innerHTML =""
        DisplayPlants(data.plants);
       }else{
        plantss.innerHTML ="";
        DisplayPlants(filtered);
       }
    })
}

 export async function SortPlants(){
  
    triage.addEventListener('click',(event)=>{
        const choice = event.target.value;
        if(choice === 'nom-asc'){
         const sorted = data.plants.sort((a,b) =>{
            return a.name.localeCompare(b.name);
         })
         plantss.innerHTML='';
         DisplayPlants(sorted);
        } else if (choice === 'nom-desc'){
          const sorted = data.plants.sort((a,b) =>{
                return b.name.localeCompare(a.name)
            })
            plantss.innerHTML='';
         DisplayPlants(sorted);
        } else if (choice === 'prix-asc'){
          const sorted = data.plants.sort((a,b) =>{
                return a.price - b.price
            })
            plantss.innerHTML='';
         DisplayPlants(sorted);
        } else if (choice === 'prix-desc'){
          const sorted = data.plants.sort((a,b) =>{
                return b.price - a.price
            })
            plantss.innerHTML='';
         DisplayPlants(sorted);
        } else if (choice === 'qte-asc'){
          const sorted = data.plants.sort((a,b) =>{
                return a.quantity - b.quantity
            })
            plantss.innerHTML='';
         DisplayPlants(sorted);
        } else if (choice === 'qte-desc'){
          const sorted = data.plants.sort((a,b) =>{
                return b.quantity - a.quantity
            })
            plantss.innerHTML='';
         DisplayPlants(sorted);
        } else {
           
            plantss.innerHTML='';
            DisplayPlants(JSON.parse(localStorage.getItem('data')).plants);
        }
    })
}
