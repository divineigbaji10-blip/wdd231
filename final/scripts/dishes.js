const dataUrl = "data/dishes.json";
export async function getDishes(){
    try{
        const response = await fetch(dataUrl);
        if(!response.ok){
            throw new Error(`Request failed with status ${response.status}`);
        }
        const dishes = await response.json();
        return dishes;
    } catch(error){
        console.error("Could not load the dishes:", error);
        return[];
    }
}