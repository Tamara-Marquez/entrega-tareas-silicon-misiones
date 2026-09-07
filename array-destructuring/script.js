// Parte A: array de valores simples 

const categorias = ["Novelas", "Ciencia Ficción", "Literarios", "Comics"];

console.log("Cantidad de categorías: "+ categorias.length);

console.log("Primera categoría: " + categorias[0]);

console.log("Última categoría: " + categorias[categorias.length-1]);

categorias.push("Fantasia");

console.log("Cantidad de categorías: " + categorias.length);

let eliminado= categorias.pop()

console.log("Categoría eliminada: " + eliminado);


//Parte B: objeto 

const usuario= {
    nombre: "Martin",
    edad: 25,
    ciudad: "Posadas",
    temaFavorito: "Lose Control"
}; 

console.log(`Bienvenido ${usuario.nombre} de ${usuario.ciudad}. Felicidades por cumplir tus ${ usuario.edad} años, quieres escuchar la canción ${usuario.temaFavorito} ?` ); 

usuario.temaFavorito= "The Door";

console.log (`Tema favorito actualizado: ${usuario.temaFavorito}`)

console.log(`Bienvenido ${usuario.nombre} de ${usuario.ciudad}. Felicidades por cumplir tus ${ usuario.edad} años, quieres escuchar la canción ${usuario.temaFavorito} ?` ); 

usuario.cantante= "Teddy Swims"

console.log(usuario);


//Parte C: array de objetos

const catalogo = [
    {
        titulo: "Matix",
        categoria: "acción",
        puntuacion: 6,
        visto: false
    },
    {
        titulo: "Apex",
        categoria: "suspenso",
        puntuacion: 7,
        visto: false
    },
    {
        titulo: "Los juegos del hambre",
        categoria: "ciencia ficcion",
        puntuacion: 9,
        visto: true
    },
    {
        titulo: "Harry potter",
        categoria: "ciencia ficcion",
        puntuacion: 10,
        visto: true
    }
];

console.log("Primer título: " + catalogo[0].titulo);

console.log("Puntaje del tercer elemeno: "+ catalogo[2].puntuacion)

// punto 12

const estado = catalogo[1].visto ? "visto" : "pendiente";

let {titulo, categoria, puntuacion} = catalogo[1];

const mensaje = `${titulo} - ${categoria} - ${puntuacion} - ${estado}`;

console.log(mensaje);

// punto 13

catalogo[0].puntuacion= 5;


console.log ("Puntaje actualizado: " + catalogo[0].puntuacion);

// punto 14

catalogo.push({titulo:"Divergente", categoria: "ciencia ficción", puntuacion: 8, visto: true});

console.log("Cantidad de elementos del catálogo: " + catalogo.length);


// Parte D: destructuring

// punto 15

const titulo1= catalogo[0].titulo;

const categoria2= catalogo[0].categoria;

const puntuacion2= catalogo[0].puntuacion;

const visto2= catalogo[0].visto;

let ver= visto2? "visto": "pendiente";

console.log (`${titulo1} - ${categoria2} - ${puntuacion2} - ${ver} `) 

// punto 16

const {nombre, ciudad} = usuario; 

console.log(`Nombre: ${nombre} - Cuidad: ${ciudad}`);

// punto 17

let [primero, segundo] = catalogo;

console.log (`Primer título: ${primero.titulo}`);
console.log (`Segundo título: ${segundo.titulo}`);


// Parte E: complementario 

// punto 18

const {titulo: tituloDestacado} = catalogo[3];

console.log("Título destacado: " + tituloDestacado)

// punto 19

let{pais}=usuario; 

pais="Argentina"; 

console.log(`País: ${pais}`);

// punto 20

let alumno1= "Tamara";
let alumno2= "Hernan";

[alumno1,alumno2]=[alumno2, alumno1];

console.log(`Valores intercambiados: ${alumno1}, ${alumno2}`);