import ClientService from "../services/client.service.js";

export default class ClientController {
    constructor() {
        this.clientService = new ClientService();
        this.getAllHotel = this.getAllHotel.bind(this);
        this.getAllRoom = this.getAllRoom.bind(this);
        this.getSpecificRoom = this.getSpecificRoom.bind(this);
        this.postBookRoom = this.postBookRoom.bind(this);
        this.postCancelBooking = this.postCancelBooking.bind(this);
    }

    getAllHotel(req, res) {
        const message = this.clientService.getAllHotel();
        res.status(200).json(message);
    }

    getAllRoom(req, res) {
        const message = this.clientService.getAllRoom();
        res.status(200).json(message);
    }

    getSpecificRoom(req, res) {
        const id =req.params.id;
        const chambre = this.clientService.getSpecificRoom(id);

        if (chambre) {
            res.json(chambre);
        }
        else {
            res.status(404).json({ error: "Chambre pas trouvé" });
        }
    }

    postBookRoom(req, res) {
        const message = this.clientService.postBookRoom();
        res.status(201).json(message);
    }

    postCancelBooking(req, res) {
        const message = this.clientService.postCancelBooking();
        res.status(201).json(message);
    }
}