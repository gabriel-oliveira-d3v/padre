class Personagem {
    constructor(
        public nome: string,
        public forca: number,
        public habilidadeMental: number,
        public poderDeAtaque: number,
        public esquiva: number,
        public resistencia: number,
        public vida: number
    ) {}
}

class Padre extends Personagem {
    constructor(nome: string, vida: number) {
        const nomeComSufixo = nome.endsWith(' Priest') ? nome : `${nome} Priest`;
        const vidaAjustada = Math.max(1, Math.min(vida, 8000)); // Garante vida entre 1 e 8000
        
        super(
            nomeComSufixo,
            0,      // força
            0,      // habilidadeMental
            0,      // poderDeAtaque
            0,      // esquiva
            0,      // resistencia
            vidaAjustada
        );
    }
}

// Exemplo de uso:
const padre1 = new Padre("Fabio de Melo", 100);
console.log(padre1.nome);        // "Fabio de Melo Priest"
console.log(padre1.forca);       // 0
console.log(padre1.vida);        // 100

const padre2 = new Padre("John", 9000); // Vida ajustada para 8000
console.log(padre2.vida);        // 8000