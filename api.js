export const GetPlants = async () => {
    const response = await fetch('./plants.json');
    if(!response.ok) throw new Error(`Erreur ${response.status}`);
    const data = await response.json();
    console.log(data)
    localStorage.setItem("data",JSON.stringify(data));
};

export async function meteoCity(city) {
    const link = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`
    try {

        let response = await fetch(link)
        if (!response.ok) throw new Error(response.status)
        let data = await response.json()
    console.log(city)
        if(city.trim() === '' || city === undefined ){
            return
        }else{
           return (data)
        }
      
    }
    catch (error) {
        console.error('fetch Api météo de city : ', error)
    }
}

export async function meteoLitutude(latitude , longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`
    try {
        const response = await fetch(url)
        if (!response.ok) throw new Error(response.status)
            let data = await response.json()
        return data;
    }
    catch(error){
        console.error('fetch Api météo de latitude et longitude' , error)
     }
}
