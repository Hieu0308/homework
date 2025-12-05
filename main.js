// ----------------------------Bai 1--------------------------------

// let a = Number(prompt("Nhập số a:"));
// let b = Number(prompt("Nhập số b:"));

// let c;

// if (isNaN(a) || isNaN(b)) {
//   alert("Vui lòng chỉ nhập số");
// } else {
//   c = a;
//   a = b;
//   b = c;

//   alert(
//     "Sau khi đổi chổ: " + "\n" + "Số a là: " + a + "\n" + "Số b là: " + b + "\n"
//   );
// }

// ----------------------------Bai 2--------------------------------
// let marth;
// let physic;
// let chemistry;

// do {
//   marth = parseFloat(prompt("Nhap diem toan:"));
//   physic = parseFloat(prompt("Nhap diem vat ly:"));
//   chemistry = parseFloat(prompt("Nhap diem hoa:"));
//   if (isNaN(marth) || isNaN(physic) || isNaN(chemistry)) {
//     alert("Chỉ nhập số, vui lòng nhập lại");
//   }
// } while (isNaN(marth) || isNaN(physic) || isNaN(chemistry));

// let average = (marth + physic + chemistry) / 3;
// let rank = "";

// if (average >= 8) {
//   rank = "A";
// } else if (average >= 6.5) {
//   rank = "B";
// } else if (average >= 5) {
//   rank = "C";
// } else {
//   rank = "D";
// }

// alert(
//   "Toan: " +
//     marth +
//     "\n" +
//     "Ly: " +
//     physic +
//     "\n" +
//     "Hoa: " +
//     chemistry +
//     "\n" +
//     "Diem trung binh: " +
//     average.toFixed(2) +
//     "\n" +
//     "Rank: " +
//     rank
// );

// ----------------------------Bai 3--------------------------------
// let a;
// let b;
// do {
//   a = Number(prompt("Nhập số a:"));
//   b = Number(prompt("Nhập số b:"));
//   if (isNaN(a) || isNaN(b)) {
//     alert("Vui lòng chỉ nhập số");
//   }
// } while (isNaN(a) || isNaN(b));
// const x = b - a;
// alert(a + "." + "x" + " + " + b + " = " + "0" + "\n" + "=>" + "x" + " = " + x);

// ----------------------------Bai 4--------------------------------
// let a;
// let b;
// let c;
// do {
//   a = Number(prompt("Nhập số a:"));
//   b = Number(prompt("Nhập số b:"));
//   c = Number(prompt("Nhập số c:"));
//   if (isNaN(a) || isNaN(b) || isNaN(c)) {
//     alert("Vui lòng chỉ nhập số");
//   }
// } while (isNaN(a) || isNaN(b) || isNaN(c));

// if (a === 0) {
//   if (b === 0) {
//     if (c === 0) {
//       alert("Phương trình có vô số nghiệm.");
//     } else {
//       alert("Phương trình vô nghiệm.");
//     }
//   } else {
//     let x = -c / b;
//     alert(
//       `Đây là phương trình bậc nhất ${b}x + ${c} = 0.\n Có một nghiệm: x = ${x.toFixed(
//         2
//       )}`
//     );
//   }
// } else {
//   let delta = b * b - 4 * a * c;
//   if (delta < 0) {
//     alert("Phương trình vô nghiệm vì Delta < 0");
//   } else if (delta === 0) {
//     let x = -b / (2 * a);
//     alert(`Phương trình có nghiệm kép: x1 = x2 = ${x}`);
//   } else {
//     let sqrtdelta = Math.sqrt(delta);
//     let x1 = (-b + sqrtdelta) / (2 * a);
//     let x2 = (-b - sqrtdelta) / (2 * a);
//     alert(`Nghiệm của phương trình là: \n x1 = ${x1} \n x2 = ${x2} `);
//   }
// }
// ----------------------------Bai 5--------------------------------
// const n = 50;
// const sum = (n * (n + 1)) / 2;
// alert(`Tổng của 50 số nguyên đầu tiên: ${sum}`);

// ----------------------------Bai 7--------------------------------

let studentCode;
let studentName;
let studentAge;
let studentSex;
const female = "nữ";
const male = "nam";

do {
  studentCode = Number(prompt("Nhập mã học sinh:"));
  if (isNaN(studentCode)) {
    alert("Mã học sinh phải là số. Vui lòng nhập lại.");
  }
} while (isNaN(studentCode));

studentName = prompt("Nhập tên học sinh:");

do {
  studentAge = Number(prompt("Nhập tuổi học sinh:"));
  if (isNaN(studentAge) || studentAge <= 0) {
    alert("Vui lòng nhập lại.");
  }
} while (isNaN(studentAge) || studentAge <= 0);

do {
  studentSex = String(prompt("Nhập giới tính học sinh (nam/nữ):"))
    .trim()
    .toLowerCase();
  if (studentSex !== male && studentSex !== female) {
    alert("Vui lòng nhập đúng giới tính.");
  }
} while (studentSex !== male && studentSex !== female);

alert(
  `THÔNG TIN HỌC SINH:\n` +
    `Mã học sinh: ${studentCode}\n` +
    `Tên học sinh: ${studentName}\n` +
    `Tuổi: ${studentAge}\n` +
    `Giới tính: ${studentSex}`
);
