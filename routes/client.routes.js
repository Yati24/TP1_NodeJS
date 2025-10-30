import Router from 'express';
import ClientController from '../controllers/client.controller.js';


export default class ClientRoutes {
    constructor() {
        this.router = new Router();
        this.clientController = new ClientController();

        // Route pour obtenir tous les clients
        this.router.get("/", this.clientController.getAllHotel);

        // Route pour obtenir tous les clients
        this.router.get("/rooms", this.clientController.getAllRoom);

        // Route pour obtenir un client spécifique par ID
        this.router.get("/room/:id", this.clientController.getSpecificRoom);

        // Route pour ajouter un nouveau client
        this.router.post("/book", this.clientController.postBookRoom);

        // Route pour modifier un client
        this.router.post("/cancel", this.clientController.postCancelBooking);

        
    }
}
