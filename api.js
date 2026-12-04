export const GetPlants = async () => {
    const response = await fetch('./plants.json');
    if(!response.ok) throw new Error(`Erreur ${response.status}`);
    const data = await response.json();
    console.log(data)
    localStorage.setItem("data",JSON.stringify(data));
};
