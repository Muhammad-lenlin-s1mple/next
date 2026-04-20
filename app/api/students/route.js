import { status } from "express/lib/response";

let products = [
    {
        id: 1,
        name: "Product 1",
        price: 10.99,
        description: "This is the description for Product 1."
        
    },
    {
        id: 2,
        name: "Product 2",
        price: 19.99,
        description: "This is the description for Product 2."
    },
    {
        id: 3,
        name: "Product 3",
        price: 5.99,
        description: "This is the description for Product 3."
    }


]

export async function GET(request) {
    return Response.json(products);
}

export async function POST(req) {
    let data = await req.json();
    let newProduct = {id: Date.now(),  ...data };
      products.push(newProduct)

    return Response.json(newProduct, {status: 201})
}

export async function DELETE(req) {
  let { id } = await req.json();

products = products.filter((product) => product.id != id);
return Response.json({ message: "Product O'chib ketdi"} , { status: 200 });

}
