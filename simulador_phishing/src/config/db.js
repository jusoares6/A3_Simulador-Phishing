const mongoose = require('mongoose');

const connectDB = async () => {

    try {

        await mongoose.connect(
            process.env.MONGO_URI,
            {
                dbName: 'simulador'
            }
        );

        console.log(
            'Banco conectado com sucesso:',
            mongoose.connection.db.databaseName
        );

    } catch (err) {

        console.error(
            'Erro ao conectar ao banco',
            err.message
        );

        process.exit(1)
    }

};

module.exports = connectDB;