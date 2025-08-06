const Order = {
    id: 'ORD-2025-0o456',

    Customer:{
        id: 'CUST-1001',
        name: 'Joe Doe',
        email: 'joe.doe@gmail.com',
    },

    address:{
        Street: '45 independence Drive',
        city: 'Lilongwe',
        Country: 'Malawi',
        PostalCode: 265
    },

    item:[{
        ProductId: 'P-001',
        name: 'Wireless Mouse',
        quantity: 2,
        price: 7500
    },
{
    ProductId: 'P-002',
    name: 'Mechanical Keyboard',
    quantity: '1',
    price: '25500'
}],

payments:{
    method: 'Mobile money',
    phone: '0999123456',
    transactionID: 'TXN-900123',
    success: 'True'
},
delivery:{
    method:'courier',
    status: 'In transit',
    estimatedDelivery: '2025-08-10'
},

discountcodes:{
    code: 'NEWUSER10',
    code: 'FREESHIP',
},

OrderTotal: 40500,

CreatedAT: '2025-08-04T14:25:00Z'

UpdatedAt: '2025-08-05T09:00:00Z'

}

Class orders {
    constructor()

}