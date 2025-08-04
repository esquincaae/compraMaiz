const dotenv = require('dotenv');
dotenv.config({ path: './.env' });
const cors = require('cors');

const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');


const DB_NAME = process.env.DB_NAME;
const DB_USER = process.env.DB_USER;
const DB_PASSWORD = process.env.DB_PASSWORD;
const DB_HOST = process.env.DB_HOST;
const DB_PORT = Number(process.env.DB_PORT);

const app = express();
app.use(cors());
app.use(express.json());

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: 'postgres',
});

//Creacion de la tabla
const Compra = sequelize.define('Compra', {
  cliente_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  timestamp: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: Sequelize.NOW,
  },
}, {
  tableName: 'compras',
  timestamps: false,
});

//Endpoint
app.post('/comprar', async (req, res) => {
  const { cliente_id } = req.body;
  const ahora = new Date();

  const ultimaCompra = await Compra.findOne({
    where: { cliente_id },
    order: [['timestamp', 'DESC']],
  });

  if (ultimaCompra) {
    const diferencia = (ahora - new Date(ultimaCompra.timestamp)) / 1000;
    if (diferencia < 60) {
      const tiempoRestante = Math.ceil(60 - diferencia);
      return res.status(429).json({ mensaje: `Reintente más tarde, Faltan ${tiempoRestante} segundos`,
        tiempoRestante
       });
    }
  }

  await Compra.create({ cliente_id, timestamp: ahora });
  res.json({ mensaje: 'Compra exitosa' });
});

sequelize.sync({ alter: true }).then(() => {
  app.listen(3001, () => console.log('Backend iniciado con Sequelize'));
});
