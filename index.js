import express from "express";
import fornecedorRouters from "./src/routes/fornecedor.routes.js"

const app = express();

app.use(express.json());

app.get("/", (request, response) => {
    response.send("API RESTful de Fornecedores em execução.");
});

app.use(fornecedorRouters);

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000...")    
}
);