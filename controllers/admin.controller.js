import AdminService from "../services/admin.service.js";

export default class AdminController {
    constructor() {
        this.adminService = new AdminService();
        this.getAllClient = this.getAllClient.bind(this);
        this.getSpecificClient = this.getSpecificClient.bind(this);
        this.postNewClient = this.postNewClient.bind(this);
        this.postEditClient = this.postEditClient.bind(this);
        this.postBookRoom = this.postBookRoom.bind(this);
        this.postCancelBooking = this.postCancelBooking.bind(this);
    }

    getAllClient(req, res) {
        const message = this.adminService.getAllClient();
        res.status(200).json(message);
    }

    getSpecificClient(req, res) {
        const id =req.params.id;
        const client = this.adminService.getSpecificClient(id);

        if (client) {
            res.json(client);
        }
        else {
            res.status(404).json({ error: "Client pas trouvé" });
        }
        /*
        const message = this.adminService.getSpecificClient();
        res.status(200).json(message);*/
    }

    postNewClient(req, res) {
        const message = this.adminService.postNewClient();
        res.status(201).json(message);
    }

    postEditClient(req, res) {
        const message = this.adminService.postEditClient();
        res.status(201).json(message);
    }

    postBookRoom(req, res) {
        const message = this.adminService.postBookRoom();
        res.status(201).json(message);
    }

    postCancelBooking(req, res) {
        const message = this.adminService.postCancelBooking();
        res.status(201).json(message);
    }
}