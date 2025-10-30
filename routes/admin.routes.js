import Router from 'express';
import AdminController from '../controllers/admin.controller.js';

export default class AdminRoutes {
    constructor() {
        this.router = new Router();
        this.adminController = new AdminController();

        // Route pour obtenir tous les clients
        this.router.get("/", this.adminController.getAllClient);

        // Route pour obtenir un client spécifique par ID
        this.router.get("/client/:id", this.adminController.getSpecificClient);

        // Route pour ajouter un nouveau client
        this.router.post("/create", this.adminController.postNewClient);

        // Route pour modifier un client
        this.router.post("/edit", this.adminController.postEditClient);

        // Route pour réserver une chambre pour un client
        this.router.post("/book", this.adminController.postBookRoom);

        // Route pour annuler une réservation pour un client
        this.router.post("/cancel", this.adminController.postCancelBooking);
        
    }
}