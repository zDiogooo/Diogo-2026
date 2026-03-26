
class Heroi {
    #pontofraco
    constructor (nome,poder,pontofraco,origem){
        this.nome = nome
        this.poder = poder
        this.#pontofraco = pontofraco
        this.origem = origem
    }
    apresentacao(){
        return `Olá, eu me chamo ${this.nome} `
    }
    Falarpontofraco(){
        return `Meu ponto fraco é ${this.#pontofraco}`
    }
}
class Heroi_Rei extends Heroi {
    constructor(nome,poder,pontofraco,origem,Nome_pai){
        super(nome,poder,pontofraco,origem)
        this.Nome_pai = Nome_pai
    }
    
    apresentacao(){
        return `Olá, eu me chamo ${this.nome} e sou um semideus tal que meu pai é ${this.Nome_pai}`
    }
    convocar_poder(){
        return 'eu sou inevitavel'
    }
}

class Heroi_DC extends Heroi {
    constructor(nome,poder,pontofraco,origem,Roupa){
        super(nome,poder,pontofraco,origem)
        this.Roupa = Roupa
    }
    apresentacao(){
        return `Olá, eu me chamo ${this.nome} e sou um herói `
    }
    usarPoder(){
        return `Eu uso o meu poder de ${this.poder}`
    }
}

const thanos = new Heroi_Rei('thanos', 'telepatia', 'Arrogância e Ego','semideus', 'lua de saturno')
console.log(thanos.apresentacao());
console.log(thanos.Falarpontofraco());
console.log(thanos.convocar_poder());

const batman = new Heroi_DC('batman', 'riqueza', 'sua humanidade', 'tragedia', 'capa preta ou azul, capuz com orelhas pontudas, botas, luvas com detalhes afiados e um cinto de utilidades com ferramentas' )
console.log(batman.apresentacao());
console.log(batman.Falarpontofraco());
console.log(batman.usarPoder());
