// controllers/carros.controller.js

const carros = [
    {id: 1, marca: 'Toyota'},
    {id: 2, marca: 'Honda'},
    {id: 3, marca: 'Ford'}
];

const index = (req, res) => {
    res.render('carros/index', { carros });
};

const show = (req, res) => {
    const { id } = req.params;
    const carro = carros.find(c => c.id === parseInt(id));

    if (!carro) {
        res.status(404).send('Carro no encontrado');
    } else {
        res.render('carros/show', { carro });
    }
};

const create = (req, res) => {
    res.render('carros/create');
};

const store = (req, res) => {
    const { marca } = req.body;
    const nuevoCarro = {
        id: carros.length + 1,
        marca
    };

    carros.push(nuevoCarro);
    res.redirect('/carros');
};

module.exports = {
    index,
    show,
    create,
    store
};