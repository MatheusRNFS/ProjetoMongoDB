const { mongo } = require('mongoose');

// 1. Importar as bibliotecas 
const express = import('express');
const mongoose = import('mongoose');
const cors = import('cors');

// 2. Confifurar o servidor Express
const app = express();
app.use(cors()); //permite que o front end acesse eeste back end
app.use(express.json()); //permite que o servidor entenda o JSON

// 3. conectar ao MongoDB
// !!! SUBSTITUA PELA SUA STRING DE CONEXAO !!!
const mongoURI = '';
mongoose.connect(mongoURI,{ useNewUrlParser: true, UseUnifieldTopology: true })
    .then(() => console.log('conectando ao MongoDB com sucesso!'))
    .catch(()=> console.error('Erro ao conectar ao MongoDB', err));

// 4. defirnir o "schema" - A estrutura dos dados 
//que corresponderá á estrutura do seu formulario
const relatorioSchema = new mongoose.Schema({
    titulo:String,
    tipo:String,
    ano:Number,
    status:String,
    data_envio:Date,
    responsavel: {
        nome: String,
        cargo: String,
        departamento: String
    },
    palavaras_chave: [String],
    revisoes:[{
        data: Date,
        revisado_por: String,
        comentario: String
    }]
});

//5. criar o "MODEL" - o objeto que representa sua coleção no banco 
const Relatorio = mongoose.model('Relatorio', relatorioSchema);

//6. criar a "Rota" ou "EndPoint" = a url que o front irá chamar 

app.post('/salvar-relatorio', async(req, res) => {
    try{
        //pega os dados que o front end enviou (estão em req.body)
        const dadosDoFormulario = req.body;

        //cria um novo documento com base nos dados
        const novoRelatorio = new Relatorio(dadosDoFormulario);

        //salva o documento no bando de dados 
        await novoRelatorio.save();

        // envia uma resposta de sucesso de volta para o front 
        res.status(201).json({ message: 'Relatorio salvo com sucesso!!'});
        console.log('relatorio salvo:', novoRelatorio);
    }catch(error){
        // se der erro, envia uma mensagem de erro
        res.status(500). json({nessage:'Ocorreu um erro ao salvar o relatorio.', error: error});
        console.error('Erro ao salvar:', error);
    }
});

const PORT= 3000; // a porta em que o back end irá roda
app.listen(PORT,() => {
    console.log(`Servidor back-end rodando na porta ${PORT}`);
});