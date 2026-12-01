const prevButton = document.getElementById('prev')
const nextButton = document.getElementById('next')
const items = document.querySelectorAll('.item')
const dots = document.querySelectorAll('.dot')
const numberIndicator = document.querySelector('.numbers')
const orderButtons = document.querySelectorAll('.btn')
const cartCount = document.getElementById('cart-count')

// VARIÁAVEIS DE CONTROLE (ESTADO DO APP) //

let active = 0; // Guarda qual slide está visível agora (0 = 1 lanche, 1=2, 2=3  ) //
const total = items.length; // Total de slide (3). Usado para saber quando volta ao inicio //
let timer;// Guarda o relógio do autoplay para podermos pausar/reiniciar depois  //
let cartItems =0; // Contador de quantos lanches foram adicionados ao carrinho //

// FUNÇÃO PRINCIPAL QUE TROCA OS SLIDES //

function update(direction) {
  // Passo 1: Apaga a classe 'active' de quem está na tela agora
  document.querySelector('.item.active').classList.remove("active")
  document.querySelector('.dot.active').classList.remove("active")

  // Passo 2: Calcula o próximo índice(loop infinito)
  if (direction > 0) {// Se clicou em "próximo"(+1)
    active = active + 1

    if (active == total) { // Passou do último (3) volta para o primeiro (0)

        active = 0 
    }
  }else if (direction < 0) {// Se clicou em "anterior" (-1)
    active = active - 1
    
    if (active < 0) { // Voltou antes do primeiro (-1) Pula para o Último (2)
        active = total -1 
    }
  }

  // Passo 3: Acende o novo slide e a nova barrinha 
  items[active].classList.add("active")
  dots[active].classList.add("active")

  // Passo 4: Atualiza o contador numérico com zero á esquerda ("01","02","03")
  numberIndicator.textContent = String(active + 1).padStart(2, '0')

  // Passo 5: Zera a contagem de 5 segundos para não trocar logo após um click manual
  resetTimer()
}


// 4. CONTROLE DO TEMPO AUTOMÁTICO (AUTOPLAY) //
function resetTimer(){
    clearInterval(timer) // Cancela o cronômetro anterior

    timer = setInterval(() => { // Cria um novo cronômetro de 5000ms (5 segundos) 
       update(1) 
    }, 5000);
}

resetTimer() // Dá a partida inicial assim que a página carrega

// 5. EVENTOS DE CLIQUE (SETAS, BARRINHAS E BOTÃO DE PEDIDO) //

prevButton.addEventListener('click',() =>{
    update(-1) // Chama a função voltando 1 posição

})

nextButton.addEventListener('click',() =>{
    update(1) // Chama a função avançando 1 posição

})

// Percorre cada barrinha (dot) e seu número de posição (index: 0, 1 ou 2)
dots.forEach((dot,index) => {
    dot.addEventListener("click", () =>{
        document.querySelector('.item.active').classList.remove('active')
        document.querySelector('.dot.active').classList.remove('active')

        active = index // Pula direto para o índice da barrinha clicada
        items[active].classList.add("active") 
        dots[active].classList.add("active")
        numberIndicator.textContent = String(active +1).padStart(2, '0')
        resetTimer() 
    })
})

// Percorre todos os botões "Adicionar ao Pedido"
orderButtons.forEach((button) => {
    button.addEventListener('click', () =>{
        cartItems++ // Soma +1 no total de itens do carrinho
        cartCount.textContent = cartItems // Mostra o novo número na bolinha do topo

        // Feedback visual temporário no botão

        const originalText = button.textContent // salva texto "Adicionar ao pedidio"

        button.textContent = "Adicionado" // Troca o texto na hora do clique

        setTimeout(() =>{ // Espera 1000ms (1 segundo) e devolve o clique o texto original
            button.textContent = originalText

        }, 1000)
    })
})