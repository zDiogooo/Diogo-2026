class Jogador {
    constructor(id, nome, pontuação) {
        this.id = id;
        this.nome = nome;
        this.pontos = number (pontuação);
    }
    resumo() {
        return `${this.nome} - ${this.pontuação}´`
    }

    adicionarPontos(pontos) {
        this.pontos += pontos;
    
  }
 nivel(){
    if (this.pontuação > 100) 
        return 'iniciante'; 
    
   if (this.pontuação > 300) {
        return 'intermediario'
   return 'avancado'
    }
 }

}
    export default Jogador