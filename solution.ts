

function formatValue  (value : string |number |boolean) : string | number | boolean  {

    if(typeof value === 'string') return value.toUpperCase();
    if(typeof value === 'number') return value * 10;
    if(typeof value === 'boolean') return !value;
    return value;
}





function getLength (input : string | any[]) : number {
    if (typeof input === 'string') return input.length;
    if(Array.isArray(input)) return input.length;
    return 0;
}





class Person {
    name : string;
    age : number;

    constructor (name : string, age : number) {
        this.name = name;
        this.age = age;
    }

    getDetails () : string {
        return `'Name: ${this.name}, Age: ${this.age}'`;
    }
}







function filterByRating (items : {title:string,rating:number}[]) : {title:string,rating:number}[] {
    return items.filter(item => item.rating>=4 && item.rating<=5)
    

}




type Users = {
    id : number;
    name : string;
    email : string;
    isActive : boolean;
}

function filterActiveUsers (users :Users[]) : Users[] {
    return users.filter (user => user.isActive === true)
}







interface Book {
    title : string;
    author : string;
    publishedYear : number;
    isAvailable : boolean;

}

function printBookDetails (book : Book)  {
    console.log(`Title: ${book.title}, Author: ${book.author}, Published Year: ${book.publishedYear}, Available: ${ (book.isAvailable) ? 'Yes' : 'No' }`);

}






function getUniqueValues (array1 : (number | string) [], array2 : (number | string) []) : (number | string)[] {
    
    const uniqueValue : (string | number)[]= [];
    let index = 0 ;

    function isExist (value : string | number) : boolean {
        for (let i = 0 ; i < index; i++ ) {
            if (uniqueValue[i] === value) {
                return true;
            }
        }
        return false;
    }

    for (let i = 0;i< array1.length;i++){
        if (!isExist(array1[i])) {
            uniqueValue[index] = array1[i];
            index++;
        }
    }

    for (let j = 0;j< array2.length;j++){
        if (!isExist(array2[j])) {
            uniqueValue[index] = array2[j];
            index++;
        }
    }

    return uniqueValue;
}






type Product = {
    name : string;
    price : number;
    quantity : number;
    discount ?: number;
}

function calculateTotalPrice (products:Product[]) : number {
    if(products.length === 0) return 0;

    const totalPrices =  products.map(product=>{
        const basePrice = product.price * product.quantity;
        const discount = product.discount ? (basePrice * product.discount) / 100 : 0;
        return basePrice - discount;

    }).reduce((total,prices)=>total + prices,0)

    return totalPrices;

}
