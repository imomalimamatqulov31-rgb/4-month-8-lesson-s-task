const { globalError, ClientError } = require("shokhijakhon-error-handler");
const readDb = require("../utils/readFile");
const writeDb = require("../utils/writeFile");



module.exports = {
    async CREATE_TODO(req, res){
      try {
         let todo = req.body
         let todos = await readDb("todos")

         let checkProduct = todos.some(t => t.title === todo.title);
         if(checkProduct) throw new ClientError("This todo already exists", 400)


             
            newTodo = { 
               id: todos.length ? todos.at(-1).id+1: 1,
               ...todo,
               count: todos.length+1,
               createdAt: new Date().toLocaleString()
            }
            todos.push(newTodo)
         
            await writeDb("todos", todos)
                return res.status(201).json({
      message: "Todo created successfully",
      data: newTodo
    });

            
      } catch (err) {
         return globalError (err, res)
         
      }


    },
      async GET_TODOS(req, res){
         try {
            let todos = await readDb("todos");
            return res.json(todos)
            
         } catch (err) {
            return globalError(req, res)
            
         }


    },
       async UPDATE_TODO(req, res){
          try {
      const { id } = req.params;
      const todos = await readDb("todos");
      const idx = todos.findIndex(todo => todo.id == id);

      if (idx === -1) {
        return res.status(404).json({ message: "Todo not found", status: 404 });
      }

      todos[idx] = { ...todos[idx], ...req.body };
      await writeDb("todos", todos);

      return res.json({ message: "Todo successfully updated", status: 200 });
    } catch (err) {
      return res.status(500).json({ message: err.message, status: 500 });
    }

    },
       async DELETE_TODO(req, res){
        try {
      let todos = await readDb("todos");
      let { id } = req.params;
      let findTodo = todos.find(todo => todo.id == id);
      if (!findTodo) throw new ClientError("Todo not found", 404);
      let filterTodo = todos.filter(todo => todo.id != id);
      await writeDb("todos", filterTodo);
      return res.json({ message: "Todo successfully deleted !", status: 200 });
    } catch (err) {
      return globalError(err, res);
    }

    },
       async GET_TODO(req, res){
         try {
            let {id} = req.params
            let todos = await readDb("todos")
            let findTodo = todos.find(todo => todo.id == id)
            if(!findTodo) throw new ClientError("Product not found", 400)

               
         return res.status(200).json(findTodo);
            
         } catch (err) {
            return globalError(err, res);
            
         }

    },

}
