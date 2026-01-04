function toCapitalise() {

   paragraph = document.getElementById("floatingTextarea2").value


   toupcase = paragraph.toUpperCase()

   document.getElementById("result").innerHTML = toupcase

}

function countVowels() {

   paragraph = document.getElementById("floatingTextarea2").value

   vowels = "aeiouAEIOU"
   count = 0

   for (i = 0; i < paragraph.length; i++) {
      if (vowels.includes(paragraph[i])) {
         count++
      }
   }

   document.getElementById("result").innerHTML = count

}


function countConsonants() {

   let paragraph = document.getElementById("floatingTextarea2").value

   consonants = "bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ"
   count = 0

   for (i = 0; i < paragraph.length; i++) {
      if (consonants.includes(paragraph[i])) {
         count++
      }
   }

   document.getElementById("result").innerHTML = count

}


function extract() {


   paragraph = document.getElementById("floatingTextarea2").value

   firstWord = paragraph.split("")[0];

   document.getElementById("result").innerHTML = firstWord

}




function toLowerCase() {

   paragraph = document.getElementById("floatingTextarea2").value


   tolowcase = paragraph.toLowerCase()

   document.getElementById("result").innerHTML = tolowcase

}


function titleCase() {

   paragraph = document.getElementById("floatingTextarea2").value

    let str4 = paragraph.tolowercase().split("")
    for (let i = 0; i < str4.length; i++) {
        if (str4[i] == " ") {
            str4[i + 1] = str4[i + 1].toUpperCase()
        }
    }
    let str5 = str4.join("")
    document.getElementById("result").innerHTML = str5
}
