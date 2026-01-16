class genericHero{
    constructor(nameHero,ageHero,typeHero,attackHero){
        this.nameHero = nameHero
        this.ageHero = ageHero
        this.typeHero = typeHero
    }
    attack(){
        let attack = ""
        switch (this.typeHero){
        case "Mago":
            attack = "Magia"
            break;
        case "Guerreiro":
            attack = "Espada"
            break;
        case "Monge":
            attack = "Artes marciais"
            break;
        case "Ninja":
            attack = "Shuriken"
            break;
        default:
            attack = "Mão"
        }
        console.log("O " + this.typeHero + " de " + this.ageHero + " anos chamado " + this.nameHero + " Atacou usando " + attack)
    }
}

let mage = new genericHero("Roberto", 15, "Mago")
let warrior = new genericHero("Cleiton", 17, "Guerreiro")
let monge = new genericHero("Drake", 19, "Monge")
let ninja = new genericHero("Zion", 13, "Ninja")

// Colocamos todos os heróis em uma lista (Array)
const grupoDeHerois = [mage, warrior, monge, ninja];

// Percorremos a lista fazendo cada um atacar
for (let i = 0; i < grupoDeHerois.length; i++) {
    grupoDeHerois[i].attack();
}