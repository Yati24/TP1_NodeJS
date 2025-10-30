import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default class AdminService {
    constructor() {
        this.getAllClient = this.getAllClient.bind(this);
        this.getSpecificClient = this.getSpecificClient.bind(this);
        this.postNewClient = this.postNewClient.bind(this);
        this.postEditClient = this.postEditClient.bind(this);
        this.postBookRoom = this.postBookRoom.bind(this);
        this.postCancelBooking = this.postCancelBooking.bind(this);
    }

    loadClients() {
        try {
            const rawData = fs.readFileSync(
                path.join(__dirname, '../json/clients.json'),
                'utf-8'
            );
            const parsed = JSON.parse(rawData);

            if (parsed.clients && Array.isArray(parsed.clients)) {
                return parsed.clients;
            }

            console.error("Format inattendu du JSON :", parsed);
            return [];
        } catch (error) {
            console.error("Erreur lors de la lecture du fichier clients.json :", error);
            return [];
        }
    }

    getAllClient() {
        return this.loadClients();
    }

    getSpecificClient(id) {
        const clients = this.loadClients();
        return clients.find(c => c.id === Number(id)) || null;
    }

    postNewClient() {
        return "Nouveau client ajouté";
    }

    postEditClient() {
        return "Client modifié";
    }

    postBookRoom() {
        return "Chambre réservée pour le client";
    }

    postCancelBooking() {
        return "Réservation annulée pour le client";
    }
}