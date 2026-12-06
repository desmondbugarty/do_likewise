const authorizeRole = (...allowedRoles) => {
    
    return (req, res, next) => {

        if (!allowedRoles.includes(req.session.role)) {
            return res.status(403).json({
                message: "Access denied.You do not have permission."
            });
        }
        next();
    };
};

export default authorizeRole;