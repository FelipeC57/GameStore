class Produto {
    constructor(nomeProduto, preco, estoque) {
        this.nome = nomeProduto;
        this.preco = preco;
        this.estoque = estoque;
    }

    vender() {
        if (this.estoque > 0) {
            this.estoque = this.estoque - 1;
            return true;
        } else {
            return false;
        }
    }
}

const produto1 = new Produto("PlayStation 5", 4499, 5);
const produto2 = new Produto("Teclado Gamer", 299.90, 7);
const produto3 = new Produto("Headset Gamer", 249.90, 6);
const produto4 = new Produto("Mouse Gamer", 179.90, 9);

let quantidade = 0;
let total = 0;

function clicouNoBotao(produto, idEstoque) {
    if (produto.vender()) {
        quantidade = quantidade + 1;
        total = total + produto.preco;

        document.getElementById(idEstoque).textContent =
            "Estoque: " + produto.estoque;

        document.getElementById("quantidade").textContent =
            quantidade;

        document.getElementById("total").textContent =
            total.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            });


        alert("Você comprou: " + produto.nome);
    } else {
        alert("O produto " + produto.nome + " acabou!");
    }
}

function finalizarCompra() {
    if (quantidade > 0) {
        alert(
            "Compra finalizada!\n" +
            "Quantidade de itens: " + quantidade +
            "\nValor total: " +
            total.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })
        );

        quantidade = 0;
        total = 0;

        document.getElementById("quantidade").textContent = 0;
        document.getElementById("total").textContent = "R$ 0,00";
    } else {
        alert("Você ainda não comprou nenhum produto!");
    }
}