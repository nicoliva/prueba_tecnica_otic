const querys = {
    create_rating: async ({ db, insert }) => {
        const query_base = "INSERT INTO ratings (product_id, rate, count) ";
        const query_values = "VALUES ($1, $2, $3) "
        const query_statement = "RETURNING *";
        const query_constructor = query_base + query_values + query_statement;
        return db.query(query_constructor, insert)
    }
}

module.exports = querys;