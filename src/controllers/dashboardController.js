const dashboardModel = require("../models/dashboardModel");

function buscarSlPorSetor(req, res) {
  // const setorId = req.params;

  // if (setorId === undefined) {
  //   res.status(400).json();
  // } else {

  dashboardModel
    .buscarSlPorSetor()
    .then((resultado) => {
      res.status(200).json(resultado);
    })
    .catch((error) => {
      console.log(error);
      res.status(500);
    });
}
// }

module.exports = {
  buscarSlPorSetor,
};
