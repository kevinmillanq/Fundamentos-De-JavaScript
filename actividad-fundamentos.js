// Variables y operaciones
let a = 10;
let b = 3;
console.log("Suma:", a + b);
console.log("Resta:", a - b);
console.log("Multiplicación:", a * b);
console.log("División:", a / b);
console.log("Módulo:", a % b);

// Tipos de datos

const nombre = "Laura";
const edad = 25;
const activo = true;
console.log(typeof nombre);
console.log(typeof edad);
console.log(typeof activo);

// Arreglos

const frutas = ["Manzana", "Banano", "Pera"];
frutas.push("Fresa");
console.log(frutas);
console.log("Cantidad:", frutas.length);

function calculadora() {
  const num1 = parseFloat(prompt("Ingresa el primer número:"));
  const num2 = parseFloat(prompt("Ingresa el segundo número:"));
  const operacion = prompt("Ingresa la operación (+, -, *, /):");
  let resultado;

  switch (operacion) {
    case "+":
      resultado = num1 + num2;
      break;
    case "-":
      resultado = num1 - num2;
      break;
    case "*":
      resultado = num1 * num2;
      break;
    case "/":
      resultado = num2 !== 0 ? num1 / num2 : "Error: división por cero";
      break;
    default:
      resultado = "Operación no válida";
  }

  alert(`Resultado: ${resultado}`);
  console.log(`Resultado de ${num1} ${operacion} ${num2} = ${resultado}`);
}

// --- Reto 2: Promedio de notas ---
function calcularPromedio() {
  // Pedir 3 notas al usuario y validar las entradas.
  function pedirNota(mensaje) {
    const entrada = prompt(mensaje);
    if (entrada === null) return null; // usuario canceló
    const valor = parseFloat(entrada.replace(',', '.'));
    return Number.isFinite(valor) ? valor : NaN;
  }

  const nota1 = pedirNota("Ingrese la primera nota (0-5):");
  if (nota1 === null) { console.log('Entrada cancelada por el usuario.'); return; }
  const nota2 = pedirNota("Ingrese la segunda nota (0-5):");
  if (nota2 === null) { console.log('Entrada cancelada por el usuario.'); return; }
  const nota3 = pedirNota("Ingrese la tercera nota (0-5):");
  if (nota3 === null) { console.log('Entrada cancelada por el usuario.'); return; }

  // Validar que las notas sean números y estén en un rango razonable (0-10)
  const notas = [nota1, nota2, nota3];
  for (let i = 0; i < notas.length; i++) {
    if (!Number.isFinite(notas[i]) || notas[i] < 0 || notas[i] > 10) {
      alert('Entrada inválida: asegúrate de ingresar números entre 0 y 10.');
      console.error('Nota inválida en la posición', i + 1, 'valor=', notas[i]);
      return;
    }
  }

  const promedio = (notas[0] + notas[1] + notas[2]) / 3;
  const texto = `El promedio es: ${promedio.toFixed(2)}`;
  alert(texto);
  console.log('Promedio de notas:', promedio.toFixed(2));

  // Mostrar el resultado en la página si existe el elemento
  const cont = document.getElementById('resultadoPromedio');
  if (cont) cont.textContent = texto;
}



// --- Reto 3: Gestor de estudiantes ---
const estudiante = {
  nombre: "Carlos Pérez",
  edad: 20,
  materias: ["Matemáticas", "Inglés", "Programación"],
  mostrarInfo: function (mostrarEnHtml = false) {
    const info = `Nombre: ${this.nombre}<br>Edad: ${this.edad}<br>Materias: ${this.materias.join(", ")}`;
    if (mostrarEnHtml) {
      const cont = document.getElementById('infoEstudiante');
      if (cont) cont.innerHTML = info;
    } else {
      console.log(`Nombre: ${this.nombre}`);
      console.log(`Edad: ${this.edad}`);
      console.log(`Materias: ${this.materias.join(", ")}`);
    }
  },
};


if (typeof document !== 'undefined') {
  const btnProm = document.getElementById('btnPromedio');
  if (btnProm) btnProm.addEventListener('click', () => calcularPromedio());

  const btnEst = document.getElementById('btnEstudiante');
  if (btnEst) btnEst.addEventListener('click', () => estudiante.mostrarInfo(true));
}
