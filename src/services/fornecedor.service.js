import fornecedorRepository from "../repositories/fornecedor.repository.js";

async function findAllFornecedorService() {
    const fornecedores = await fornecedorRepository.findAllFornecedorRepository();
    return fornecedores;
}

async function findFornecedorByIdService(id) {
    if (isNaN(id)) {
        throw new Error("ID inválido!");
    }

    const fornecedor = await fornecedorRepository.findFornecedorByIdRepository(id);

    if (!fornecedor) {
        throw new Error("Fornecedor não encontrado!");
    }

    return fornecedor;
}

async function createFornecedorService(novoFornecedor) {
    const { cnpj, nome, email } = novoFornecedor;

    // Regra de negócio: impede o cadastro se algum campo crucial estiver em falta ou em branco
    if (!cnpj || !nome || !email) {
        throw new Error("Os campos 'cnpj', 'nome' e 'email' são obrigatórios.");
    }

    const fornecedor = await fornecedorRepository.createFornecedorRepository(novoFornecedor);
    if (!fornecedor) {
        throw new Error("Erro ao criar novo fornecedor!");
    }
    return fornecedor;
}

async function updateFornecedorService(id, fornecedorAtualizado) {

    if (isNaN(id)) {
        throw new Error("ID inválido!");
    }
    const { cnpj, nome, email } = fornecedorAtualizado;

    if (!cnpj || !nome || !email) {
        throw new Error("Para atualizar, todos os campos ('cnpj', 'nome', 'email') devem ser preenchidos.");
    }

    const fornecedor = await fornecedorRepository.findFornecedorByIdRepository(id);
    if (!fornecedor) {
        throw new Error("Fornecedor não encontrado!");
    }

    const fornecedorRetorno = await fornecedorRepository.updateFornecedorRepository(id, fornecedorAtualizado);
    if (!fornecedorRetorno) {
        throw new Error("Erro ao atualizar o fornecedor!");
    }

    return fornecedorRetorno;
}

async function deleteFornecedorService(id) {
    if (isNaN(id)) {
        throw new Error("ID inválido!");
    }
    const fornecedor = await fornecedorRepository.findFornecedorByIdRepository(id);

    if (!fornecedor) {
        throw new Error("Fornecedor não encontrado!");
    }

    const mensagemRetorno = await fornecedorRepository.deleteFornecedorRepository(id);

    if (!mensagemRetorno) {
        throw new Error("Erro ao deletar fornecedor!");
    }

    return mensagemRetorno;
}

export default {
    findAllFornecedorService,
    findFornecedorByIdService,
    createFornecedorService,
    updateFornecedorService,
    deleteFornecedorService
}