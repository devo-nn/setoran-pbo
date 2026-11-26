const attacker = {
    atk(nama){
        console.log(`${nama} menyerang musuh`)
    }
}

const healer = {
    heal(nama){
        console.log(`${nama} mengheal teman`)
    }
}

const tanker = {
    tank(nama){
        console.log(`${nama} menahan serangan`)
    }
}

function applycapabilities(target, ...capabilities){
    capabilities.forEach(capability =>{
        Object.assign(target.prototype, capability)
    })
}

class knight{
    constructor(nama){
        this.nama = nama
    }
}

class mage{
    constructor(nama){
        this.nama = nama
    }
}

applycapabilities(knight, attacker, tanker)
applycapabilities(mage, healer)

const knight1_3444 = new knight ('knight_3444')
const healer1_3444 = new mage ('mage_3444')

knight1_3444.tank('knight_3444')
knight1_3444.atk('knight_3444')
healer1_3444.heal('healer_3444')
console.log(`${knight1_3444.nama} bisa healing? ${typeof knight1_3444.heal === 'function'}`)
console.log(`${healer1_3444.nama} bisa menyerang? ${typeof healer1_3444.atk === 'function'}`)