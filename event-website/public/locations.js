import Algeria from "./algeria_state"

function getWilayaByCode(code) {
  const commune = Algeria.find(c => c.wilaya_code === code);
  if (!commune) return null;

  return {
    code: commune.wilaya_code,
    name_ascii: commune.wilaya_name_ascii,
    name: commune.wilaya_name
  };
}

const locations = [
    {
        id: 1,
        name: "Sheraton Annaba Hotel",
        state: getWilayaByCode("23"),
        district: getWilayaByCode("23"),
        municipality: getWilayaByCode("23"),
        address: "123, Bd Victor Hugo, Annaba 23000",
        email: "SheratonAnnaba@gmail.com",
        phone_number: "038452000",
        capacity: 200,
        availability: true,
        price: 50000,
        image: "./sliderpics/Sheraton Annaba Hotel.webp",
        audio_Visual_Equipment: true,
        internet_Access: true,
        chairs_tables: true,
        catering_Services: true,
        accessible_restrooms: true,
        parking_Facilities: true,
        climate_Control: true
    },
    {
        id: 2,
        name: "uberge Thais",
        state: getWilayaByCode("06"),
        district: getWilayaByCode("06"),
        municipality: getWilayaByCode("06"),
        address: "VV84+8MQ, Toudja 06340",
        email: "ubergeThais@gmail.com",
        phone_number: "038425032",
        capacity: 30,
        availability: true,
        price: 24000,
        image: "./sliderpics/uberge Thais.webp",
        audio_Visual_Equipment: true,
        internet_Access: false,
        chairs_tables: true,
        catering_Services: true,
        accessible_restrooms: false,
        parking_Facilities: true,
        climate_Control: true
    },
    {
        id: 3,
        name: "Sofitel Algiers Hamma Garden",
        state: getWilayaByCode("16"),
        district: getWilayaByCode("16"),
        municipality: getWilayaByCode("16"),
        address: "172 Rue Hassiba Ben Bouali, Algiers 16015",
        email: "HammaGarden@gmail.com",
        phone_number: "038452000",
        capacity: 150,
        availability: true,
        price: 50000,
        image: "./sliderpics/Sofitel Algiers Hamma Garden.webp",
        audio_Visual_Equipment: true,
        internet_Access: true,
        chairs_tables: true,
        catering_Services: true,
        accessible_restrooms: true,
        parking_Facilities: true,
        climate_Control: true
    },
    {
        id: 4,
        name: "Le Méridien Oran Hotel & Convention Centre",
        state: getWilayaByCode("31"),
        district: getWilayaByCode("31"),
        municipality: getWilayaByCode("31"),
        address: "Les Genets Chemin De Wilaya, Route 75, Oran 31000",
        email: "MeridienOranHotel@gmail.com",
        phone_number: "038452000",
        capacity: 200,
        availability: true,
        price: 50000,
        image: "./sliderpics/Le Méridien Oran Hotel.webp",
        audio_Visual_Equipment: true,
        internet_Access: true,
        chairs_tables: true,
        catering_Services: true,
        accessible_restrooms: true,
        parking_Facilities: true,
        climate_Control: true
    },
    {
        id: 5,
        name: "La Crique, Algiers",
        state: getWilayaByCode("16"),
        district: getWilayaByCode("16"),
        municipality: getWilayaByCode("16"),
        address: "Plage d'El Djamila",
        email: "PlagedElDjamila@gmail.com",
        phone_number: "038452000",
        capacity: 200,
        availability: true,
        price: 50000,
        image: "./sliderpics/Plage d'El Djamila.webp",
        audio_Visual_Equipment: true,
        internet_Access: true,
        chairs_tables: true,
        catering_Services: true,
        accessible_restrooms: true,
        parking_Facilities: true,
        climate_Control: true
    },
]

export default locations