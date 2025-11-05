
// 1.
// let id = prompt('enter product id');
// switch (id) {
//     case "1":
//         alert ('Available 10');
//         break;

//         case "2":
//         alert ('Available 256 pcs.');
//         break;

//         case "3":
//          alert ('Available 53 pcs.');
//         break;

//         case "4":
//        alert ('There are 3 available.');
//         break;

//         case "4":
//       alert ('Out of stock');
//         break;

//     default:
//         break;
// } 




// 2.
// let month = prompt('Ayın adını daxil edin:').toLowerCase();

// switch (month) {
//     case "yanvar":
//         alert('1-ci ay');
//         break;
//     case "fevral":
//         alert('2-ci ay');
//         break;
//     case "mart":
//         alert('3-cü ay');
//         break;
//     case "aprel":
//         alert('4-cü ay');
//         break;
//     case "may":
//         alert('5-ci ay');
//         break;
//     case "iyun":
//         alert('6-cı ay');
//         break;
//     case "iyul":
//         alert('7-ci ay');
//         break;
//     case "avqust":
//         alert('8-ci ay');
//         break;
//     case "sentyabr":
//         alert('9-cu ay');
//         break;
//     case "oktyabr":
//         alert('10-cu ay');
//         break;
//     case "noyabr":
//         alert('11-ci ay');
//         break;
//     case "dekabr":
//         alert('12-ci ay');
//         break;
//     default:
//         alert('Belə ay yoxdur!');
// }


// 3.
// let date = prompt("Tarixi bu formatda daxil edin: YYYY.MM.DD (məs: 2009.12.19)");

// let year = date.split(".")[0];
// let month = date.split(".")[1];
// let day = date.split(".")[2];

// let result = "";

// switch (month) {
//     case "01":
//     case "1":
//         result = `${day} Yanvar ${year}-cı il`;
//         break;
//     case "02":
//     case "2":
//         result = `${day} Fevral ${year}-ci il`;
//         break;
//     case "03":
//     case "3":
//         result = `${day} Mart ${year}-cü il`;
//         break;
//     case "04":
//     case "4":
//         result = `${day} Aprel ${year}-cü il`;
//         break;
//     case "05":
//     case "5":
//         result = `${day} May ${year}-ci il`;
//         break;
//     case "06":
//     case "6":
//         result = `${day} İyun ${year}-cı il`;
//         break;
//     case "07":
//     case "7":
//         result = `${day} İyul ${year}-cı il`;
//         break;
//     case "08":
//     case "8":
//         result = `${day} Avqust ${year}-cı il`;
//         break;
//     case "09":
//     case "9":
//         result = `${day} Sentyabr ${year}-cı il`;
//         break;
//     case "10":
//         result = `${day} Oktyabr ${year}-cı il`;
//         break;
//     case "11":
//         result = `${day} Noyabr ${year}-cı il`;
//         break;
//     case "12":
//         result = `${day} Dekabr ${year}-cı il`;
//         break;
//     default:
//         result = "Ay düzgün daxil edilməyib!";
// }

// console.log(result);




// 19. 
// const a = 10;
// const ifade1 = a < 15;   // true
// const ifade2 = a <= 10;  // true
// const ifade3 = a != 20;  // true
// const ifade4 = a !== 20; // true
// const ifade5 = a == 10;  // true

// console.log(`a = ${a}`);
// console.log(`a < 15 → ${ifade1}`);
// console.log(`a <= 10 → ${ifade2}`);
// console.log(`a != 20 → ${ifade3}`);
// console.log(`a !== 20 → ${ifade4}`);
// console.log(`a == 10 → ${ifade5}`);

// const value2 = 20;
// console.log(`\nvalue2 = ${value2}`);
// console.log(`value2 > 15 → ${value2 > 15}`);
// console.log(`value2 <= 10 → ${value2 <= 10}`);
// console.log(`value2 != 20 → ${value2 != 20}`);
// console.log(`value2 !== 20 → ${value2 !== 20}`);





// 20.
// let age = prompt("Yaşınızı daxil edin:");

// if (+age < 18) {
//   alert("Access denied");
// } else {
//   alert("Access granted");
// }

// 21.
// const input = prompt("Üç ikirəqəmli ədəd daxil edin (məs: 45 46 47):");


// 22.
// let year = prompt(' Ili daxil edin:').toLowerCase();
// if (year % 4==0) {
//     console.log("Il uzun ildir");
    
// } else{
//     console.log("Il uzun il deyil")
// }

// 23.
// let gender = prompt ("Cinsinizi daxil edin (F və ya M)")
// if(gender==="M" || gender==="m") {
//     alert("Male");
// }else if (gender==="F" || gender==="f") {
//     alert("Female");
// }else{
//         alert(
//             "Cinsinizi daxil edin"
//         )
// }


