const db = require("../../repository/db");
const product_repository = require("../../repository/querys/product");
const rating_repository = require("../../repository/querys/rating");

const controller = async (req, res) => {
    const client = await db.connect();
    try {
        await client.query("BEGIN");
        const { title, price, description, image, category_id } = req.body;
        const rating = Number((Math.random() * (5 - 1) + 1).toFixed(1));;
        const count = Math.floor(Math.random() * 250) + 1;

        const product_payload = [title, price, description, image, category_id];
        const created_product = await product_repository.create_products({ db: client, insert: product_payload });
        if (!created_product?.rowCount || created_product?.rowCount === 0) throw new Error("ERROR_QUERY.CANNOT_CREATE_PRODUCT");
        
        const rating_payload = [created_product.rows[0].id, rating, count]
        const created_rating = await rating_repository.create_rating({ db: client, insert: rating_payload })
        if (!created_rating?.rowCount || created_rating?.rowCount === 0) throw new Error("ERROR_QUERY.CANNOT_CREATE_RATING");

        const { rows } = created_product;
        const response = { message: "success", data: rows };

        await client.query("COMMIT");
        return res.status(200).send(response);
    } catch (error) {
        await client.query("ROLLBACK");
        return res.status(500).send({ message: "error", data: "ERROR_CONTROLLER.CANNOT_CREATE_PRODUCTS" });
    } finally {
        client.release();
    }

}

module.exports = controller;