class imc {
    constructor(peso, altura) {
        this.peso = peso;
        this.altura = altura;
        this.imc = this.peso / (this.altura * this.altura);
    }
    calcularIMC() {
        return this.imc;
    }
    calcularIMCRedondeado() {
        return this.imc.toFixed(2);
    }

    determinarCategoria() {
        let categoria = '';

        if (this.imc < 18.5) {
            categoria = 'Bajo peso';
        } else if (this.imc >= 18.5 && this.imc < 24.9) {
            categoria = 'Normal';
        } else if (this.imc >= 25 && this.imc < 29.9) {
            categoria = 'Sobrepeso';
        } else {
            categoria = 'Obesidad';
        }
        return categoria;
    }

    imagenCategoria() {
        let imagen = '';

        if (this.imc < 18.5) {
            imagen = 'images/bajoPeso.jpg';
        } else if (this.imc >= 18.5 && this.imc < 24.9) {
            imagen = 'images/pesoNormal.png';
        } else if (this.imc >= 25 && this.imc < 29.9) {
            imagen = 'images/sobrepeso.jpg';
        } else {
            imagen = 'images/obesidad.jpg';
        }
        return imagen;
    }
    generarResumen() {
        const imcRedondeado = this.calcularIMCRedondeado();
        const categoria = this.determinarCategoria();


        return `PESO: <strong> ${this.peso} kg </strong> <br>
                ALTURA: <strong> ${this.altura} m </strong> <br>
                IMC: <strong> ${imcRedondeado} </strong> <br>
                CATEGORÍA: <strong> ${categoria} </strong> <br>`;
    }
}

//escuchador
document.getElementById('formularioIMC').addEventListener("submit", function (e) {
    //e
    e.preventDefault();
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const objIMC = new imc(peso, altura);

    const rutaImagen = objIMC.imagenCategoria();

    document.getElementById('resultadoIMC').innerHTML = objIMC.generarResumen();
    document.getElementById('imagenResultado').src = rutaImagen;

});