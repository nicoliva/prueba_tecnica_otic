const db = require("../../repository/db");
const product_repository = require("../../repository/querys/product");

const controller = async (req, res) => {
    const client = await db.connect();
    try {
        const { id } = req.params;

        const delete_where = [id];
        const result = await product_repository.delete_products({ db: client, where: delete_where });
        if (!result?.rowCount || result?.rowCount === 0) throw new Error("ERROR_QUERY.CANNOT_DELETE_PRODUCT");

        const { rows } = result;
        const response = { message: "success", data: rows };
        return res.status(200).send(response);
    } catch (error) {
        return res.status(500).send({ message: "error", data: "ERROR_CONTROLLER.CANNOT_DELETE_PRODUCTS" });
    } finally {
        client.release();
    }

}

module.exports = controller;