window.addEventListener("load", function(){
    let canvas = document.getElementById("canvas");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let ctx = canvas.getContext("2d");
    
    // configurações das linhas
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.strokeStyle = "hsl("+Math.random()*360+", 100%, 50%)";
    ctx.shadowColor = 'rgba(0, 0, 0, 1)';
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    ctx.shadowBlur = 7;
    
    // Número de braços do fractal
    let lados = 1;
    
    // Número de subdivisões
    let profundidade = 1;
    
    // Número de braços de um segmento
    let bracos = 1;
    
    // comprimento de cada segmento
    let comprimento = 50;
    
    // ângulo entre os segmentos
    let angulo = 0.3;
    
    // fator de escala entre os segmentos
    let tamanho = 0.5;
    
    // controles
    const randomizar = this.document.getElementById("aleatorio");
    const slider_sides = this.document.getElementById("lados");
    const slider_spread = this.document.getElementById("spread");
    const slider_branches = this.document.getElementById("bracos");
    const slider_depth = this.document.getElementById("profundidade");
    const slider_resize = this.document.getElementById("caimento");
    const slider_length = this.document.getElementById("tamanho");
    
    randomizar.addEventListener("click", function(e){
        lados = Math.floor(Math.random()*14)+2;
        bracos = Math.floor(Math.random()*2)+1;

        if(bracos > 1){
            profundidade = Math.floor(Math.random()*5)+2;
        }else{
            profundidade = Math.floor(Math.random()*8)+4;
        }
        angulo = Math.random()*2.1+0.1;
        tamanho = Math.random()*0.35 + 0.4;
        ctx.strokeStyle = "hsl("+Math.random()*360+", 100%, 50%)";

        slider_sides.value = lados;
        slider_spread.value = angulo;
        slider_depth.value = profundidade;
        slider_branches.value = bracos;
        slider_resize.value = tamanho;
        slider_length.value = comprimento;
        criarFractal();
    });
    
    slider_sides.addEventListener("input", function(e){
        //console.log(e.target.value);
        lados = Number(e.target.value);
        criarFractal();
    });
    
    slider_spread.addEventListener("input", function(e){
        //console.log(e.target.value);
        angulo = Number(e.target.value);
        criarFractal();
    });
    
    slider_depth.addEventListener("input", function(e){
        //console.log(e.target.value);
        profundidade = Number(e.target.value);
        criarFractal();
    });
    
    slider_branches.addEventListener("input", function(e){
        //console.log(e.target.value);
        bracos = Number(e.target.value);
        criarFractal();
    });
    
    slider_resize.addEventListener("input", function(e){
        //console.log(e.target.value);
        tamanho = Number(e.target.value);
        criarFractal();
    });
    
    slider_length.addEventListener("input", function(e){
        //console.log(e.target.value);
        comprimento = Number(e.target.value);
        criarFractal();
    });
    
    // desenha um braço do fractal
    function desenhaBraco(nivel){
        if(nivel >= profundidade) return;
        ctx.beginPath();
        ctx.moveTo(0,0);
        ctx.lineTo(comprimento,0);
        ctx.stroke();
        let ramos = 0;
        
        for(let i = 0 ; i < bracos ; i++){
            ctx.save();
            ctx.scale(tamanho,tamanho);
            ctx.translate(comprimento/tamanho - (comprimento/tamanho/bracos)*i,0);
            ctx.rotate(angulo);
            desenhaBraco(nivel+1);
            ctx.restore();
            
            ctx.save();
            ctx.scale(tamanho,tamanho);
            ctx.translate(comprimento/tamanho-(comprimento/tamanho/bracos)*i,0);
            ctx.rotate(-angulo);
            desenhaBraco(nivel+1);
            ctx.restore();
        }
    }
    
    // cria o fractal completo
    function criarFractal(){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.save();
        // move o ponto inicial para o centro da tela
        ctx.translate(canvas.width/2, canvas.height/2);
        ctx.scale(1.5,1.5);
        ctx.rotate(Math.PI*2);
        for(let i = 0 ; i < lados; i++){
            desenhaBraco(0);
            ctx.rotate(Math.PI*2/lados);
        }
        ctx.restore();
    }

    criarFractal();
});

window.addEventListener("resize", function(){
    let canvas = document.getElementById("canvas");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
