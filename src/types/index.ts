export type MenuItem = {
    id: number
    name: string
    price: number
}

export interface OrderItem extends MenuItem {
    quantity: number
}