const storageKey = "naija-kitchen-favorites";
export function getFavorites(){
    try{
        return JSON.parse(localStorage.getItem(storageKey)) || [];
    } catch (error){
        return [];
    }
}
export function isFavorite(id){
    return getFavorites().includes(id);
}
export function toggleFavorite(id){
    const favorites = getFavorites();
    const updated = favorites.includes(id)
        ? favorites.filter((favoriteId) => favoriteId !== id)
        : [...favorites, id];
    try{
        localStorage.setItem(storageKey, JSON.stringify(updated));
    } catch(error){
        console.error("Could not save favorites:", error);
    }
    return updated.includes(id);
}