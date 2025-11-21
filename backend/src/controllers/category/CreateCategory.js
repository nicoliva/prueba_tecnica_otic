const db = require("../../repository/db");
const category_repository = require("../../repository/querys/category");

const controller = async (req, res) => {
    const client = await db.connect();
    try {
        const { name } = req.body;

        const payload = [name];
        const result = await category_repository.create_category({ db: client, insert: payload });
        if (!result?.rowCount || result?.rowCount === 0) throw new Error("ERROR_QUERY.CANNOT_CREATE_CATEGORY");

        const { rows } = result;
        const response = { message: "success", data: rows };
        return res.status(200).send(response);
    } catch (error) {
         return res.status(200).send({ message: "error", data: "ERROR_CONTROLLER.CANNOT_CREATE_CATEGORY" });
    } finally {
        client.release();
    }

}

module.exports = controller;