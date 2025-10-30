import Router from 'express';

export default class HelloRoutes {
    constructor() {
        this.router = new Router();

        this.router.get("/", (req, res) => {
            res.status(200).json("hello");
        });

        this.router.delete("/", (req, res) => {
            res.status(200).json("Suppression OK");
        });

        this.router.post("/", (req, res) => {
            res.status(201).json("Création OK");
        });
    }
}