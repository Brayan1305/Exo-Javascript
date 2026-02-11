// function supprimeDoublons(list){
// for (list = [0,1,1,2,3,3,4]){
//     list include
//     listfinal = [new Set(list)]
// }
// }
// console.log(list)

function dernierElement(list){
    if(list == []){
        return false
    }
    
    let n = list.length - 1
    return list[n]


}

let maList = [13,5,8,3,10]

// function additionListe(liste, nombre){
//     if(list == []){
//         return 0
//     }
//     let somme = 0
// let somme = list.length + i
// somme += i

// }

function supprimeDoublons(liste) {
    let newListe = []
for(let i = 0; i<newListe.length; i++){
    let ElementListe = liste[i]
    if(!newListe.include(liste[i])){
        return newListe.push(liste[i])
    }
}

}
console.log(newList)
let liste = [5,10,10,15]