import { useState } from "react"
import { estilos } from "../style/Estilos"
import Aula11_Produto from "./Aula11_produto"

const Aula11_CadastroProdutos = () => {

    const [listaProdutos, setListaProdutos] = useState([
        {

            nome: "hotWheels",
            preco: "20",
            linkProduto: "https://www.amazon.com.br/Hot-Wheels-McLaren-W1-JBC17/dp/B0G51WN88X?source=ps-sl-shoppingads-lpcontext&ref_=fplfs&psc=1&smid=A3QMNVFUUC032A",
            linkImagem: "https://m.media-amazon.com/images/I/718D7c-xGmL._AC_SX679_.jpg",
            Categoria: "brinquedo",
            freteGratis: true

        }

    ])

    const [nome, setNome] = useState([])
    const [preco, setPreco] = useState([])
    const [imagem, setImagem] = useState([])
    const [linkProduto, setLinkProduto] = useState([])
    const [categoria, setCategoria] = useState([])
    const [freteGratis, setFreteGratis] = useState(false)

function botaoAdicionar(){

    adicionarProduto()
}


    const adicionarProduto = () => {

        const novoProduto = {
            nome : nome,
            preco: preco,
            imagem: imagem,
            linkProduto: linkProduto,
            categoria: categoria,
            freteGratis: freteGratis
        }

        const novaLista = [...listaProdutos, novoProduto]

        setListaProdutos(novaLista)

        localStorage.setItem("produtos", JSON.stringify(novaLista))

        setNome("")
        setPreco("")
        setImagem("")
        setLinkProduto("")
        setCategoria("")
        setFreteGratis(false)
    }




    const estilos = {
   
    container:{
        display:"flex",
        flexDirection:"column",
        gap:"10px",
        width:"400px"
    },
   
    input:{
        padding:"8px"
    },
   
    botao:{
        backgroundColor:"red",
        color:"white",
        padding:"10px",
        borderRadius:"8px"
    }
}

    return (

        <div style={estilos.container}>

            <h1>Cadastro de produtos</h1>

            <input
                type="text"
                style={estilos.input}
                placeholder="Nome"
                value={nome}
                onChange={(e)=>setNome(e.target.value)}
                />

            <input
                type="number"
                style={estilos.input}
                placeholder="Preço"
                value={preco}
                onChange={(e)=>setPreco(e.target.value)}
            />

            <input
                type="url"
                style={estilos.input}
                placeholder="URL da imagem"
                value={imagem}
                onChange={(e)=>setImagem(e.target.value)}
            />

            <input
                type="url"
                style={estilos.input}
                placeholder="Link do Produto"
                value={linkProduto}
                onChange={(e)=>setLinkProduto(e.target.value)}
            />

            <select style={estilos.input}value={categoria}onChange={(e)=>setCategoria(e.target.value)}>
                <option value="">Selecione uma categoria</option>
                <option value="Eletronico">Eletrônico</option>
                <option value="Roupa">Roupa</option>
                <option value="Casa">Casa</option>
            </select>

            <label>
                <input type="checkbox"checked={freteGratis}onChange={(e)=>setFreteGratis(e.target.checked)}/>
                <span>Frete Gratis</span>
            </label>

            <button style={estilos.botao}onClick={adicionarProduto}>
                Adicionar Produto
            </button>

            <hr />
                <div style={{ display:'flex', gap: 10, flexWrap:'wrap' }} >
                    {
                        listaProdutos.map( (produto, pos) => (
                            <Aula11_Produto key={pos} produto={produto} />
                        ) )
                    }
                </div>
        </div>
    )
}
export default Aula11_CadastroProdutos;