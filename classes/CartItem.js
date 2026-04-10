export default class CartItem {

    constructor(product, quantity) {

        this.product = product
        this.quantity = quantity

    }

    getTotal() {

        return this.product.preco * this.quantity

    }

}