let bd = require("../repository/bd.json")

class Service {

    getFuncionarios() {
        return bd
    }
    addFuncionario(obj) {
        const { funcao, cpf } = obj
        const objetoFunc = { id: bd.length + 1, funcao, cpf }

        if (!funcao || !cpf) {
            throw new Error(`Algo está errado. Tente Novamente.`)
        }
        if (funcao == " " || cpf == " ") {
            throw new Error(`Preencha todos os campos.`)

        }

        bd.push(objetoFunc)
        return "Funcionario inseridop com Sucesso"
    }

    editarFuncionario(id, obj) {
        let objetoFunc = bd.find(u => u.id == id)
        if (!objetoFunc) {
            throw new Error(`Funcionario com o id ${id} nãoi encontrado.`)

        }
        objetoFunc.funcao = obj.funcao
        objetoFunc.cpf = obj.cpf
        return "Funcionario editado com sucesso"
    }

    deletarFuncionario(id) {
        let objetoFunc = bd.find((u) => u.id == id)
        if (!objetoFunc) {
            throw new Error(`Funcionario com o id ${id} nãoi encontrado.`)

        }
        bd = bd.filter(u => u.id != id)
        return "Funcionario Excluído"
    }
}
module.exports = Service