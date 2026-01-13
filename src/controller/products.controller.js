const { globalError, ClientError } = require("shokhijakhon-error-handler");
const readDb = require("../utils/readFile");
const writeDb = require("../utils/writeFile");



module.exports = {
    async CREATE_PRODUCT(req, res){
      try {
         let product = req.body
         let products = await readDb("products")

         let checkProduct = products.some(p => p.name === product.name);
         if(checkProduct) throw new ClientError("Product already exists", 400)


             
            newProduct = { 
               id: products.length ? products.at(-1).id+1: 1,
               ...product,
               count: products.length+1,
               createdAt: new Date().toLocaleString()
            }
            products.push(newProduct)
         
            await writeDb("products", products)
                return res.status(201).json({
      message: "Product created successfully",
      data: newProduct
    });

            
      } catch (err) {
         return globalError (err, res)
         
      }


    },
      async GET_PRODUCTS(req, res){
         try {
            let products = await readDb("products");
            return res.json(products)
            
         } catch (err) {
            return globalError(req, res)
            
         }


    },
       async UPDATE_PRODUCT(req, res){
          try {
      const { id } = req.params;
      const products = await readDb("products");
      const idx = products.findIndex(product => product.id == id);

      if (idx === -1) {
        return res.status(404).json({ message: "Product not found", status: 404 });
      }

      products[idx] = { ...products[idx], ...req.body };
      await writeDb("products", products);

      return res.json({ message: "Product updated", status: 200 });
    } catch (err) {
      return res.status(500).json({ message: err.message, status: 500 });
    }

    },
       async DELETE_PRODUCT(req, res){
        try {
      let products = await readDb("products");
      let { id } = req.params;
      let findProduct = products.find(product => product.id == id);
      if (!findProduct) throw new ClientError("Product not found", 404);
      let filterproduct = products.filter(product => product.id != id);
      await writeDb("products", filterproduct);
      return res.json({ message: "Product successfully deleted !", status: 200 });
    } catch (err) {
      return globalError(err, res);
    }

    },
       async GET_PRODUCT(req, res){
         try {
            let {id} = req.params
            let products = await readDb("products")
            let findProduct = products.find(product => product.id == id)
            if(!findProduct) throw new ClientError("Product not found", 400)

               
         return res.status(200).json(findProduct);
            
         } catch (err) {
            return globalError(err, res);
            
         }

    },

}



