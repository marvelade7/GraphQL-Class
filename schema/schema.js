const graphql = require("graphql");
const {
    GraphQLObjectType,
    GraphQLString,
    GraphQLSchema,
    GraphQLInt,
    GraphQLList,
    GraphQLNonNull,
    GraphQLID,
} = graphql;
const _ = require("lodash");
const bookModel = require("../models/bookModel");
const authorModel = require("../models/authorModel");

const books = [
    {
        id: "1",
        name: "The Silent Patient",
        genre: "Psychological Thriller",
        authorId: "1",
    },
    { id: "2", name: "Dune", genre: "Sci-Fi", authorId: "2" },
    {
        id: "3",
        name: "To Kill a Mockingbird",
        genre: "Classic Fiction",
        authorId: "3",
    },
    {
        id: "4",
        name: "The Seven Husbands of Evelyn Hugo",
        genre: "Historical Fiction",
        authorId: "4",
    },
    { id: "5", name: "Project Hail Mary", genre: "Sci-Fi", authorId: "1" },
    { id: "6", name: "Gone Girl", genre: "Mystery / Thriller", authorId: "2" },
    { id: "7", name: "1984", genre: "Dystopian", authorId: "3" },
    { id: "8", name: "Normal People", genre: "Romance / Drama", authorId: "4" },
    { id: "9", name: "Atomic Habits", genre: "Self-Help", authorId: "2" },
    { id: "10", name: "The Hobbit", genre: "Fantasy", authorId: "1" },
];

const BookType = new GraphQLObjectType({
    name: "Book",
    fields: () => ({
        id: { type: GraphQLString },
        name: { type: GraphQLString },
        genre: { type: GraphQLString },
        authorId: { type: GraphQLID },
        author: {
            type: AuthorType,
            resolve(parent, args) {
                console.log(parent);
                return _.find(authors, { id: parent.authorId });
            },
        },
    }),
});

const authors = [
    { id: "1", name: "Alex Michaelides", age: 48, gender: "Male" },
    { id: "2", name: "Frank Herbert", age: 65, gender: "Male" },
    { id: "3", name: "Harper Lee", age: 89, gender: "Female" },
    { id: "4", name: "Taylor Jenkins Reid", age: 42, gender: "Female" },
];

const AuthorType = new GraphQLObjectType({
    name: "Author",
    fields: () => ({
        id: { type: GraphQLString },
        name: { type: GraphQLString },
        age: { type: GraphQLInt },
        gender: { type: GraphQLString },
        books: {
            type: new GraphQLList(BookType),
            resolve(parent, args) {
                return _.filter(books, { authorId: parent.id });
            },
        },
    }),
});

const Mutation = new GraphQLObjectType({
    name: "Mutation",
    fields: {
        addAuthor: {
            type: AuthorType,
            args: {
                name: { type: new GraphQLNonNull(GraphQLString) },
                age: { type: new GraphQLNonNull(GraphQLInt) },
                nationality: { type: new GraphQLNonNull(GraphQLID) },
                gender: { type: new GraphQLNonNull(GraphQLString) },
            },
            async resolve(parent, args) {
                try {
                    let author = new authorModel({
                        name: args.name,
                        age: args.age,
                        nationality: args.nationality,
                        gender: args.gender,
                    });
                    console.log("author saved");
                    return await author.save();
                } catch (err) {
                    console.log(err);
                }
            },
        },
        addBook: {
            type: BookType,
            args: {
                name: { type: new GraphQLNonNull(GraphQLString) },
                genre: { type: new GraphQLNonNull(GraphQLString) },
                authorId: { type: new GraphQLNonNull(GraphQLID) },
            },
            async resolve(parent, args) {
                try {
                    let book = new bookModel({
                        name: args.name,
                        genre: args.genre,
                        authorId: args.authorId,
                    });
                    return await book.save();
                } catch (err) {
                    console.log(err);
                }
            },
        },
    },
});

const RootQuery = new GraphQLObjectType({
    name: "RootQueryType",
    fields: {
        book: {
            type: BookType,
            args: { id: { type: GraphQLString } },
            resolve(parent, args) {
                console.log("args", args);
                console.log("parent", parent);
                // return _.find(books, {id: args.id})
                return bookModel.findById(args.id);
            },
        },
        author: {
            type: AuthorType,
            args: { id: { type: GraphQLString } },
            resolve(parent, args) {
                // return _.find(authors, {id: args.id})
                return authorModel.findById(args.id);
            },
        },
        books: {
            type: new GraphQLList(BookType),
            resolve(parent, args) {
                // console.log(books)
                // return books
                return bookModel.find({});
            },
        },
        authors: {
            type: new GraphQLList(AuthorType),
            resolve(parent, args) {
                // return authors
                return authorModel.find({});
            },
        },
    },
});

module.exports = new GraphQLSchema({
    query: RootQuery,
    mutation: Mutation,
});

// www.github.com/Oluwafemi-John1/GraphQL-Book-App
