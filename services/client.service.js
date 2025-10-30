import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default class ClientService {
    constructor() {
        this.getAllHotel = this.getAllHotel.bind(this);
        this.getAllRoom = this.getAllRoom.bind(this);
        this.getSpecificRoom = this.getSpecificRoom.bind(this);
        this.postBookRoom = this.postBookRoom.bind(this);
        this.postCancelBooking = this.postCancelBooking.bind(this);
    }

    loadHotel() {
        try {
            const rawData = fs.readFileSync(
                path.join(__dirname, '../json/hotel.json'),
                'utf-8'
            );
            const parsed = JSON.parse(rawData);
            return parsed;
        } catch (error) {
            console.error("Erreur lors de la lecture du fichier hotel.json :", error);
            return null;
        }
    }

    getAllHotel() {
        return this.loadHotel();
    }

    getAllRoom() {
        const hotel = this.loadHotel();
        if (hotel && Array.isArray(hotel.rooms)) {
            return hotel.rooms;
        }
        return [];
    }

    getSpecificRoom(id) {
        const hotel = this.loadHotel();
        if (hotel && Array.isArray(hotel.rooms)) {
            return hotel.rooms.find(r => r.id === Number(id)) || null;
        }
        return null;
    }

    postBookRoom() {
        return "Chambre réservée";
    }

    postCancelBooking() {
        return "Réservation annulée";
    }
}
