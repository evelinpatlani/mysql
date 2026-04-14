const models = require("../database/models");

const createPlanta = async (req, res) => {
	try {
		const planta = await models.Planta.create(req.body);
		return res.status(201).json({
			planta
		});
	}catch (error){
		return res.status(500).json({error: error.message});
	}
};

const getAllPlanta = async (req, res) => {
	console.log('getting planta');
	try{
		const planta = await models.Planta.findAll({
			include: []
		});
		return res.status(200).json({ planta });
	}catch(error) {
		return res.status(500).send(error.message);
	}
};

module.exports = {
	createPlanta,
	getAllPlanta
};
