class Hero {
    constructor(name, age, type) {
        this.name = name
		this.age = age
		this.type = type
		if (type === "mago") {
		this.attack = "magia"
		} else if (type === "guerreiro") {
		this.attack = "espada"
		} else if (type === "monge") {
		this.attack = "artes marciais"
		} else if (type === "ninja") {
		this.attack = "suriken"
		}
    }
	attackLog() {
	console.log(`O ${this.type} atacou usando ${this.attack}`)
	}
}
	let atck = new Hero("João", 25, "mago")
	atck.attackLog()
