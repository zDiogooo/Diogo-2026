class pessoa{
    #documento;
    nome;
    idade;      
    constructor(nome, idade, documento){
        this.nome = nome;
        this.idade = idade;
        this.#documento = documento;
    }
apresentar(){
    return`${this.nome}, ${this.idade} anos.`;

}
}
const pessoal = new pessoa("tambaqui", 20, "123.456.789-00");
console.log(pessoal.apresentar());