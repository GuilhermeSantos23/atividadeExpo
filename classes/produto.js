export default class Produto {

    constructor(id, name, description, image, preco = []) {

        this.id = id
        this.name = name
        this.description = description
        this.image = image
        this.preco = preco

    }

}