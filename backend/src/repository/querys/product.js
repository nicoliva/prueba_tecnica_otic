const querys = {
    obtain_products: async ({ db }) => {
        const query_constructor = `
            SELECT
                products.id AS id,
                products.title,
                products.price::float8,
                products.description,
                categories.name AS category,
                categories.id AS category_id,
                products.image,
                JSON_BUILD_OBJECT('rate', ratings.rate, 'count', ratings.count) AS rating

            FROM products
            JOIN categories ON categories.id = products.category_id
            JOIN ratings ON ratings.product_id = products.id
        `
        return db.query(query_constructor)
    },
    create_products: async ({ db, insert }) => {
        const query_base = "INSERT INTO products (title, price, description, image, category_id) ";
        const query_values = "VALUES ($1, $2, $3, $4, $5) "
        const query_statement = "RETURNING *";
        const query_constructor = query_base + query_values + query_statement;
        return db.query(query_constructor, insert)
    },
    update_products: async ({ db, where, update }) => {
        const query_base = "UPDATE products"
        const query_values = " SET title = $1, price = $2, description = $3, image = $4, category_id = $5"
        const query_where = " WHERE id = $6"
        const query_statement = " RETURNING *";
        const query_constructor = query_base + query_values + query_where + query_statement;
        return db.query(query_constructor, [...update, ...where]);
    },
    delete_products: async ({ db, where }) => {
        const query_base = "DELETE FROM products";
        const query_where = " WHERE id = $1";
        const query_statement = " RETURNING *";
        const query_constructor = query_base + query_where + query_statement;
        return db.query(query_constructor, [...where]);
    },
}

module.exports = querys;