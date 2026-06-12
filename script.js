
let compras = []


function adicionarCompra(){
    let mensagem = document.getElementById("mensagem")
    
    let mensagemRemocao = "O item foi removido da lista"
    let mensagemSucesso = "Compra adicionada"
    let mensagemErro = "Compra nao adicionada"
    
    let inputCompras = document.getElementById("inputCompras")
    let compra = inputCompras.value.trim()


    // if(compra.trim() === ""){
    //     mensagem.textContent = mensagemErro
    // }else{
    //     // mensagem.textContent = mensagemSucesso
    //     compras.push(compra)
    //     renderizarCompras() 
    // }
    compras.push(compra)
    renderizarCompras()

    inputCompras.value = ""
}

function renderizarCompras(){
    let listaCompras = document.getElementById("listaCompras")
    listaCompras.innerHTML = ""
    for(let i=0; i < compras.length; i++){
        let novaCompra = document.createElement("li")
        novaCompra.classList.add("novaCompra")
        
        let textoCompra = document.createElement("span")
        textoCompra.textContent = compras[i]
        novaCompra.appendChild(textoCompra)
        
        let botaoRemove = document.createElement("button")
        novaCompra.appendChild(botaoRemove)
        botaoRemove.classList.add("remover") 
        botaoRemove.textContent = "Remover"
        botaoRemove.onclick= () => removerCompra(i)
        
        
        let botaoEdite = document.createElement("button")
        botaoEdite.classList.add("editar")
        novaCompra.appendChild(botaoEdite)
        botaoEdite.textContent = "Editar"
        botaoEdite.onclick = () => editarCompra(i)
        
        listaCompras.appendChild(novaCompra)

    }
}

function removerCompra(i){
    compras.splice(i, 1)
    renderizarCompras()

}

function editarCompra(i){
    let compraEditada= prompt("Editar compra")
    if(compraEditada.trim !== ""){
        compras[i] = compraEditada
        renderizarCompras()
    }
}