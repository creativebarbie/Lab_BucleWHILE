// EJERCICIO 1

function ejercicio1() {

    let continuar = "S";

    let resultadoFinal = "";



    while(continuar === "S") {

        let numero1 =
        Number(prompt("Introduce el primer número"));

        let numero2 =
        Number(prompt("Introduce el segundo número"));



        let suma =
        numero1 + numero2;



        resultadoFinal +=
        "La suma es: " + suma + "<br>";



        continuar =
        prompt("¿Quieres continuar? (S/N)");

        continuar =
        continuar.toUpperCase();
    }



    resultadoFinal +=
    "<br>¡Hasta luego!";



    document.getElementById("resultado1").innerHTML =
    resultadoFinal;
}

// EJERCICIO 2

function ejercicio2() {

    let numero = 0;

    let acumulador = 0;

    let contador = 0;

    let texto = "";



    while(numero >= 0) {

        numero =
        Number(prompt("Introduce un número negativo para salir"));



        if(numero >= 0) {

            acumulador += numero;

            contador++;



            texto +=
            "Número introducido: " +
            numero +
            "<br>";
        }
    }



    texto +=
    "<br>Suma total: " + acumulador;



    texto +=
    "<br>Cantidad de números introducidos: " +
    contador;



    document.getElementById("resultado2").innerHTML =
    texto;
}