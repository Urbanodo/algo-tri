function insertionSort(arr) {
    let n = arr.length;

    for (let i = 1; i < n; i++) {
        // L'élément que l'on veut insérer au bon endroit
        let key = arr[i];
        let j = i - 1;

        // Déplace les éléments plus grands que "key" d'une position vers la droite
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j = j - 1;
        }

        // Insère "key" à sa position correcte
        arr[j + 1] = key;
    }

    return arr;
}

// Exemple d'utilisation
let tableau = [8, 4, 5, 2, 9, 1];
console.log("Tableau trié :", insertionSort(tableau));
