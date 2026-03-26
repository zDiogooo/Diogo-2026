import jogador from "../models/Jogador.js";

let listaJogadores = [
    new jogador(1, 'Douglas', 0), 
    new jogador(2, 'Ricardo', 0),
    new jogador(3, 'Marco Antonio', 300)
];

const jogadorController = {
    listar: (req, res) => {
        res.render("jogadores.ejs", { jogadores: listaJogadores });
    },
    
    adicionar: (req, res) => {
        const { id, nome, pontos } = req.body;
        const novoJogador = new jogador(Number(id), nome, Number(pontos));
        listaJogadores.push(novoJogador);
        res.redirect("/jogadores");
    },

    adicionarPontos: (req, res) => {
        const { id, pontos } = req.body;
        const player = listaJogadores.find(l => l.id === Number(id));

        if (player) {
            player.adicionarPontos(Number(pontos));
        }
        
        res.redirect("/jogadores");
    }
};

export default jogadorController;