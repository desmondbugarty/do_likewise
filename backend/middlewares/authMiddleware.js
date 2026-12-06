const isAuthenticated = (req, res, next) =>{

    if (!req.session.userId) {

        return res.status(401).json({
            message: "Authentication required. Please log in."
        });
    }

    next();
};

export default isAuthenticated;