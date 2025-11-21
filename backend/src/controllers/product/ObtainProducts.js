const db = require("../../repository/db");
const product_repository = require("../../repository/querys/product");

const controller = async (req, res) => {
    const client = await db.connect();
    try {
        const result = await product_repository.obtain_products({ db: client });
        if (!result?.rows) throw new Error("ERROR_QUERY.CANNOT_OBTAIN_PRODUCTS");

        const { rows } = result;
        const response = { message: "success", data: rows };

        return res.status(200).send(response);
    } catch (error) {
        console.log(error)
        return res.status(500).send({ message: "error", data: "ERROR_CONTROLLER.CANNOT_OBTAIN_PRODUCTS" });
    } finally {
        client.release();
    }

}

module.exports = controller;