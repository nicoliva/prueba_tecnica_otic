const db = require("../../repository/db");
const category_repository = require("../../repository/querys/category");

const controller = async (req, res) => {
    const client = await db.connect();
    try {
        const result = await category_repository.obtain_category({ db: client });
        if (!result?.rows) throw new Error("ERROR_QUERY.CANNOT_OBTAIN_CATEGORIES");

        const { rows } = result;
        const response = { message: "success", data: rows };

        return res.status(200).send(response);
    } catch (error) {
        return res.status(200).send({ message: "error", data: "ERROR_CONTROLLER.CANNOT_OBTAIN_CATEGORIES" });
    } finally {
        client.release();
    }

}

module.exports = controller;