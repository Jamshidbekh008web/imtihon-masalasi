// 1-masala sonning juft yoki toq son ekanligini aniqlovchi dastur yozing

// let son = +prompt("son kiritin");

// if (son % 2 === 0) {
//   console.log("Bu son juft");
// } else {
//   console.log("Bu son toq");
// }

//=============================================================================================================================================================

// 2-masala foydalanuvchidan 3-xonalik son oling ular ichida eng kattasi qaysi honada ekanligi aniqlovchi dastur yozing va consolega chiqaring

// let son = +prompt("3 xonali son kiritin");

// let birlik = son % 10;
// let onlik= Math.floor((son % 100) / 10);
// let yuzlik = Math.floor(son / 100);

// if (yuzlik >= onlik && yuzlik >= birlik) {
//   console.log("Eng katta raqam yuz xonasida:", yuzlik);
// } else if (onlik >= yuzlik && onlik >= birlik) {
//   console.log("Eng katta raqam on xonasida:", onlik);
// } else {
//   console.log("Eng katta raqam birlik xonada:", birlik);
// }

//===========================================================================================================================================================

//3-maslaa sonning ishorasini aniqlovchi dastur yozing bunda console.log musbat manfiy yoki nol degan stringlar qaytarsin.

// let son = +prompt("son kiritin");

// if (son > 0) {
//   console.log("musbat ");
// } else if (son < 0) {
//   console.log("manfiy ");
// } else {
//   console.log("son 0 ga teng");
// }

//===========================================================================================================================================================
//4-masala   3-xonalik son kiritilsa uni sozlarda ifodalovchi dastur yozing.

// let son = +prompt('3 xonali son kiritin')

// let yuzlik = Math.floor(son / 100)
// let onlik = Math.floor((son % 100) / 10)
// let birlik = son % 10

// let nom = ''

// switch (yuzlik) {
// 	case 1:
// 		all += 'bir yuz '
// 		break
// 	case 2:
// 		all += 'ikki yuz '
// 		break
// 	case 3:
// 		all += 'uch yuz '
// 		break
// 	case 4:
// 		all += "to'rt yuz "
// 		break
// 	case 5:
// 		all += 'besh yuz '
// 		break
// 	case 6:
// 		all += 'olti yuz '
// 		break
// 	case 7:
// 		all += 'yetti yuz '
// 		break
// 	case 8:
// 		all += 'sakkiz yuz '
// 		break
// 	case 9:
// 		all += "to'qiz yuz "
// 		break
// }

// switch (onlik) {
// 	case 1:
// 		all += "o'n "
// 		break
// 	case 2:
// 		all += 'yigirma '
// 		break
// 	case 3:
// 		all += "o'ttiz "
// 		break
// 	case 4:
// 		all += 'qiriq '
// 		break
// 	case 5:
// 		all += 'ellik '
// 		break
// 	case 6:
// 		all += 'oltimish '
// 		break
// 	case 7:
// 		all += 'yetmish '
// 		break
// 	case 8:
// 		all += 'sakson '
// 		break
// 	case 9:
// 		all += "to'qson "
// 		break
// }

// switch (birlik) {
// 	case 1:
// 		all += 'bir'
// 		break
// 	case 2:
// 		all += 'ikki'
// 		break
// 	case 3:
// 		all += 'uch'
// 		break
// 	case 4:
// 		all += "to'rt"
// 		break
// 	case 5:
// 		all += 'besh'
// 		break
// 	case 6:
// 		all += 'olti'
// 		break
// 	case 7:
// 		all += 'yetti'
// 		break
// 	case 8:
// 		all += 'sakkiz'
// 		break
// 	case 9:
// 		all += "to'qqiz"
// 		break
// }

// console.log(nom)

//==============================================================================================================================================================

// 5-masala kabisa yilini aniqlovchi dastur yozing

// let year = +prompt("yil kiriting");
// if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
//   console.log(year + "  Kabisa yili");
// } else {
//   console.log(year + "  Oddiy yil");
// }

//==========================================================================================================================================================================

// 6-masala  foydalanuvchi 2ta son kiritadi ulardan eng kichigini qaytaruvchi dastur yozing bunda Math dan foydalanmang  budna  && operatorlaridan foydalaning

// let son1 = +prompt("son kiriting");
// let son2 = +prompt("2 - son kiriting");

// let son3 = son1;

// if (son2 < son1) {
//   son3 = son2;
// }
// console.log("kichik");

//============================================================================================================================================================================

// 7-savol let const var kalit sozlarini bir birdan farqini yozib qoldiring
