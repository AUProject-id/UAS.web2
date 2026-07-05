const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Recipe = sequelize.define('Recipe', {
    title: { type: DataTypes.STRING, allowNull: false },
    ingredients: { type: DataTypes.TEXT, allowNull: false },
    steps: { type: DataTypes.TEXT, allowNull: false }
}, { tableName: 'recipes', timestamps: true });

const Comment = sequelize.define('Comment', {
    username: { type: DataTypes.STRING, allowNull: false },
    comment_text: { type: DataTypes.TEXT, allowNull: false }
}, { tableName: 'comments', timestamps: true });

Recipe.hasMany(Comment, { foreignKey: 'recipeId', onDelete: 'CASCADE' });
Comment.belongsTo(Recipe, { foreignKey: 'recipeId' });

module.exports = { sequelize, Recipe, Comment };