const formulario = documet.getElementByd("formulario");
if (formulario){
    formulario.addEventListener('submit',funcion(event)){
        event.preventDefault();
        const limiteTabla = parseInt(document.getElementById("numero").value)
        const limiteMultiplicacion=parseInt(document.getElementById("limite").value)
        let salidaÇ='';
        let tabla = 1;

        while (tabla<= limiteMultiplicacion){
            
            let resultado = tabla* limiteMultiplicacion;
            salida += '<br>';
            tabla++;
        }
        const resultadoDiv = document.getElementById('resultado');
        resultadoDiv=document.getElementById('resultado');

    }
}