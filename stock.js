 const products =[
    {
        name: "Rice ( 50kg bag)",
        qty: 6,
        qty: 6,

        minQty:2,
        buy:21000,
        sell:23500
    },
    {
        name:"Groundnut oil (1L)",
        qty: 1,
        minQty:6,
        buy:1100,
        sell:1300
    },
    {
        name:"Sugar (1kg)",
        qty:0,
        minQty:5,
        buy :750,
        sell:900
    },
    {
        name:"Maggi cubes(packet)", qty: 30,minQty:10, buy:900, sell:1000
    }
 ];
 const lowStock=products.filter((p)=>p.qty<=p.minQty);
 console.log("Products to restock: ");
 for ( const p of lowStock){
    console.log("- "+ p.name +": "+p.qty+"left");
 }
 const stockValue=products.reduce((total,p)=>total+ p.qty*p.buy,0);
 console.log("\n STOCK VALUE AT BUYING PRICE: ",stockValue,"XAF");
 function profitPerUnit(product){return product.sell-product.buy;}
 function profitPerUnit(product) {
  return product.sellingPrice - product.costPrice;
}
 const highestProfitProduct=products.reduce((highest,current)=>profitPerUnit(current)>profitPerUnit(highest)?current:highest);

 console.log("\nProduct with highest profit per unit: ");
 console.log(highestProfitProduct.name);
 console.log("profit per unit: ",profitPerUnit(highestProfitProduct),"XAF");

 function outOfStock(products){
  return products.filter(p => p.qty < p.minQty);
 }
 const empty= outOfStock(products);
 console.log("\n PRODUCTS  OUT OF STOCK: ");
 for (const p  of empty){
    console.log("- "+ p.name);
 }
 const stockValueAtSelling=products.reduce((sum, p)=>sum+p.sell*p.qty,0);
 console.log("\nStock values at selling price: ",stockValueAtSelling,"XAF");
 const totalProfit=products.reduce((sum, p)=>sum+profitPerUnit(p)+p.qty,0);
 console.log("\nProfit if Mami Ngum  sells everything: ",totalProfit,"XAF");