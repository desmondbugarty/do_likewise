const validateProduct = (req, res, next) => {
    try {
        if (
            !req.body ||
            typeof req.body !== "object" ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                message: "Request body must be a valid JSON object"
            });
        }

        const { name, price, description, category, inStock, imageUrl } = req.body;

        if (
            typeof name !== "string" || !name.trim() ||
            !Number(price) || price < 1 ||
            typeof description !== "string" || !description.trim() ||
            typeof category !== "string" || !category.trim() ||
            typeof inStock !== "boolean" ||
            typeof imageUrl !== "string"
        ) {
            return res.status(400).json({
                message: "Invalid product information"
            });
        }

        next();

    } catch (error) {
        next(error);
    }
}

export default validateProduct;

