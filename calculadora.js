function digitar(caractere) {
    let visor = document.getElementById("visor");

    
    if (visor.value == "0") {
        visor.value = caractere;
    } else {
        
        visor.value = visor.value + caractere;
    }
}


function limpar() {
    document.getElementById("visor").value = "0";
    }
    

    function calcular() {
    const visor = document.getElementById("visor");
    const lista = document.getElementById("listaHistorico");

    try {
        let conta = visor.value
            .replace(/÷/g, "/")
            .replace(/×/g, "*")
            .replace(/\^/g, "**")
            .replace(/sin\(/g, "Math.sin((Math.PI / 180)*")
            .replace(/cos\(/g, "Math.cos((Math.PI /180)*")
            .replace(/tan\(/g, "Math.tan((Math.PI/180)*")
            .replace(/log\(/g, "Math.log10(")
            .replace(/sqrt\(/g, "Math.sqrt(") 
            .replace(/pi/g, "Math.PI");
        
        
        console.log(conta);
        let resultado = eval(conta);

        visor.value = resultado;

        if (lista) {
            let item = document.createElement("li");
            item.textContent = conta + " = " + resultado;
            lista.appendChild(item);
        }

    } catch (erro) {
        console.log(erro); // MUITO IMPORTANTE
        visor.value = "Erro";
    }
}


function porcentagem() {
  let display = document.getElementById("display");
  let valor = parseFloat(display.value);

  if (!isNaN(valor)) {
    display.value = valor / 100;
  }
}

function adicionarPonto() {
    const visor = document.getElementById('visor'); // Seleciona o ecrã da calculadora
    
    // Verifica se o valor atual já contém um ponto
    if (!visor.value + '.' )
        visor.value += '.';
    }

function deleteLast() {
    const visor = document.getElementById("visor");

    if (visor.value.length > 0) {
        visor.value = visor.value.slice(0, -1);
    }
}


function mostrarPi() {
    document.getElementById("visor").value += Math.PI;
}


function calcularRaiz() {
    const visor = document.getElementById("visor");
    let valor = parseFloat(visor.value);

    if (!isNaN(valor) && valor >= 0) {
        visor.value = Math.sqrt(valor);  
    }
}

function alternarTema() {
    document.body.classList.toggle("light-mode");
}

function alternarHistorico() {
    const area = document.getElementById("areaHistorico");

    if (area.style.display === "none") {
        area.style.display = "block";
    } else {
        area.style.display = "none";
    }
}

        function alternarCientifico() {
            const area = document.getElementById("cientifico");

            if (area.style.display === "none") {
                area.style.display = "grid";
            } else {
                area.style.display = "none";
            }
        }

        function calcularSeno() {
            const visor = document.getElementById("visor");
            visor.value = Math.sin(parseFloat(visor.value));
        }

        function calcularCosseno() {
            const visor = document.getElementById("visor");
            visor.value = Math.cos(parseFloat(visor.value));
        }

        function calcularTangente() {
            const visor = document.getElementById("visor");
            visor.value = Math.tan(parseFloat(visor.value));
        }

        function calcularLogaritmo() {
            const visor = document.getElementById("visor");
            visor.value = Math.log10(parseFloat(visor.value));
        }

        function calcularPotencia() {
            const visor = document.getElementById("visor");
            visor.value = Math.pow(parseFloat(visor.value), 2);
        }

        function inserir(value) {
            const visor = document.getElementById("visor");
            visor.value += value;
        }
