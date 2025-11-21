const querys = {
    obtain_category: async ({ db }) => {
        const query_constructor = "SELECT * FROM categories"
        return db.query(query_constructor)
    },
    create_category: async ({ db, insert }) => {
        const query_base = "INSERT INTO categories (name) ";
        const query_values = "VALUES ($1) "
        const query_statement = "RETURNING *";
        const query_constructor = query_base + query_values + query_statement;
        return db.query(query_constructor, insert)
    }
}

module.exports = querys;