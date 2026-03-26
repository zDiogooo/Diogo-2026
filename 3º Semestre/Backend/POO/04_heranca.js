class pessoa{
    constructor(nome, idade){
        this.nome = nome;
        this.idade = idade;
    }
    apresentar(){
        return`${this.nome}, ${this.idade} anos.`;
    }}

class estudante extends pessoa{
    constructor(nome,cpf){
        super(nome, idade);
        this.cpf = cpf;
    }
    apresentar(){
        return super.apresentar() + ` Estou estudando ${this.curso}.`;}
}
class pessoaJuridica extends pessoa{
    constructor(cnpj){
        super();
        this.cnpj = cnpj;
    }
}
const estudante1 = pessoaJuridica("tambaqui", 20);
console.log(estudante1.apresentar());

const sesi = new pessoaJuridica("123.456.789-00");
console.log(sesi.apresentar());

clas BruxoGrifino extends estudante{
    constructor(nome, idade, feitico, nivelMagia){
        super(nome, idade);
        this.feitico = feitico;
        this.nivelMagia = nivelMagia;
    }
    verMagia(){
        return this.nivelMagia;
    }
}
