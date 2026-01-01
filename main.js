import * as MathUtils from './math.js';

function clickOne(){
    console.log(MathUtils.tong(2, 3));
    console.log(MathUtils.hieu(5, 2));
    console.log(MathUtils.tich(2, 3));
    console.log(MathUtils.thuong(6, 2));
}

function clickTwo(){
    const dataJSON = `{
    "name": "Lê Văn A",
    "age": 20,
    "email": "levana@gmail.com",
    "address": {
        "street": "Số 123, đường ABC",
        "city": "Hà Nội",
        "country": "Việt Nam"
    }
    }`;

    const obj = JSON.parse(dataJSON);

    const name = obj.name;
    const email = obj.email;
    const city = obj.address.city;

    console.log(name, email, city);
}

function clickThree(){
    const dataJSON = `
    [
        {
        "name": "Lê Văn A",
        "age": 30,
        "skills": ["JavaScript", "HTML", "CSS"]
        },
        {
        "name": "Nguyễn Thị B",
        "age": 25,
        "skills": ["Python", "Java", "C++"]
        },
        {
        "name": "Đỗ Văn C",
        "age": 35,
        "skills": ["Ruby", "PHP", "SQL"]
        }
    ]
    `;

    const arr = JSON.parse(dataJSON);

    const maps = arr.map(user => user.name);
    console.log(maps);
}

function clickFour(){
    const ordersJSON = `
    [
        {
        "id": 1,
        "items": [
            {
            "productId": 1,
            "quantity": 2
            },
            {
            "productId": 2,
            "quantity": 1
            }
        ]
        },
        {
        "id": 2,
        "items": [
            {
            "productId": 3,
            "quantity": 3
            }
        ]
        }
    ]
    `;

    const productsJSON = `
    [
        {
        "id": 1,
        "name": "iPhone 12",
        "price": 1200
        },
        {
        "id": 2,
        "name": "Samsung Galaxy S21",
        "price": 1000
        },
        {
        "id": 3,
        "name": "Google Pixel 5",
        "price": 900
        }
    ]
    `;

    function calculateOrderTotal(orderId){
        const orders = JSON.parse(ordersJSON);
        const products = JSON.parse(productsJSON);

        const order = orders.find(o => o.id === orderId);
        if (!order) {
            return "Không tìm thấy đơn hàng.";
        }

        const total = order.items.reduce((sum, item) => {
            const product = products.find(p => p.id === item.productId);
            if (product) {
                return sum + (product.price * item.quantity);
            }
            return sum;
        }, 0);
        return total;

    }
    console.log(calculateOrderTotal(1));
    console.log(calculateOrderTotal(2));
    console.log(calculateOrderTotal(3));
}

function clickFive(){
    let productsJSON = `
    [
        {
        "id": 1,
        "name": "iPhone 12",
        "price": 1200
        },
        {
        "id": 2,
        "name": "Samsung Galaxy S21",
        "price": 1000
        },
        {
        "id": 3,
        "name": "Google Pixel 5",
        "price": 900
        }
    ]
    `;

    function deleteProduct(idToDelete) {
        let products = JSON.parse(productsJSON);

        const updatedProducts = products.filter(product => product.id !== idToDelete);
        productsJSON = JSON.stringify(updatedProducts);

        return updatedProducts;
    }

    console.log("Before:", JSON.parse(productsJSON));
    console.log("After:", deleteProduct(2));
    console.log("Present:", productsJSON);
}

function clickSix(){    
    const productsJSON = `
    [
        {
        "id": 1,
        "name": "iPhone 12",
        "quantity": 10
        },
        {
        "id": 2,
        "name": "Samsung Galaxy S21",
        "quantity": 5
        },
        {
        "id": 3,
        "name": "Google Pixel 5",
        "quantity": 8
        }
    ]
    `;

    function calculateTotalQuantity() {
        const products = JSON.parse(productsJSON);

        const total = products.reduce((accumulator, currentProduct) => {
            return accumulator + currentProduct.quantity;
        }, 0); 

        return total;
    }

    console.log("Tổng số lượng:", calculateTotalQuantity()); 
}

const btn = document.getElementById("myBtn");
btn.addEventListener("click", clickOne);

const btn2 = document.getElementById("myBtn2");
btn2.addEventListener("click", clickTwo);

const btn3 = document.getElementById("myBtn3");
btn3.addEventListener("click", clickThree);

const btn4 = document.getElementById("myBtn4");
btn4.addEventListener("click", clickFour);

const btn5 = document.getElementById("myBtn5");
btn5.addEventListener("click", clickFive);

const btn6 = document.getElementById("myBtn6");
btn6.addEventListener("click", clickSix);