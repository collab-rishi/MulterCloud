// const { create } = require("domain");
// const { Model, Sequelize, Datatypes } = require("sequelize");

module.exports = (Sequelize, Datatypes) => {
    Image.init(
    {
        url: Datatypes.STRING,
        secure_url: Datatypes.STRING,
        tags: Datatypes.STRING,
        uploadedAt: Datatypes.DATE,
        userId: Datatypes.INTEGER,
        isDeleted: Datatypes.BOOLEAN,
        createdAt: Datatypes.DATE,
        updatedAt: Datatypes.DATE,
    },
    {
        Sequelize,
        modelName: "Image"

    }
);
    return Image;
};