// let input = document.getElementById("inputbox")
// let buttons = document.querySelectorAll("button")


// let string = "";
// let arr = Array.from(buttons);
// arr.forEach(button => {
//     buttons.addEventListener('click', (e) => {
//         if(e.target.innerHTML == '='){
//             string = eval(string);
//             input.value =string;
//         }
    


// // 1. Elements ko Select karna
// let input = document.getElementById("inputbox"); 
// let buttons = document.querySelectorAll("button"); 

// // 2. Data store karne ke liye variable
// let string = ""; 
 
// // 3. Buttons ki list ko Array mein badalna
// let arr = Array.from(buttons);

// // 4. Har button par "Nazar" rakhna (Loop)
// arr.forEach(button => {
//     button.addEventListener('click', (e) => {
        
//         // 5. Check karna ki kaunsa button daba hai
//         let buttonText = e.target.innerHTML;

//         if(buttonText == '='){
//             string = eval(string); // Ganit (Math) solve karna
//             input.value = string;  // Result box mein dikhana
//         } 
//         else if(buttonText == 'Ac'){
//             string = "";           // Sab saaf (Clear) karna
//             input.value = string;
//         }
//         else if(buttonText == 'del'){
//             string = string.substring(0, string.length - 1); // Ek piche wala hatana
//             input.value = string;
//         }
//         else {
//             string += buttonText;  // Numbers ko ek ke baad ek jodna
//             input.value = string;
//         }
//     });
// });


let input = document.getElementById("inputbox");
let buttons = document.querySelectorAll("button");

let string = "";

let arr = Array.from(buttons);
arr.forEach(button => {
    button.addEventListener("click", (e) => {
     buttonText = e.target.innerHTML 

    if (buttonText == '=')
        {
        string = eval(string);
        input.value = string;
        }
   else if (buttonText == 'Ac')
    {
        string = "";
        input.value = string;
    }
   else if (buttonText == 'del')
    {
        string = string.substring(0, string.length - 1);
        input.value = string;
    }
   else {
          string += buttonText
          input.value = string;
        } 
        });
    });
    