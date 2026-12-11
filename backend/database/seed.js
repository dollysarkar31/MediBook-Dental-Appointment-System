
const db = require("./db");

db.serialize(() => {
    // Add two sample dentists without creating duplicates
    const dentists = [
        ["Dr. Dentist One", "General Dentist", 5],
        ["Dr. Dentist Two", "Dental Surgeon", 3]
    ];

    dentists.forEach((dentist) => {
        db.run(
            `INSERT INTO dentists (name, specialization, experience)
             SELECT ?, ?, ?
             WHERE NOT EXISTS (
                 SELECT 1 FROM dentists WHERE name = ?
             )`,
            [...dentist, dentist[0]]
        );
    });

    // Add sample dental services
    const services = [
        ["Dental Checkup", "General dental examination", 30],
        ["Teeth Cleaning", "Professional teeth cleaning", 30],
        ["Tooth Filling", "Treatment for cavities", 30],
        ["Tooth Extraction", "Removal of damaged teeth", 30],
        ["Root Canal Treatment", "Treatment for infected tooth pulp", 30],
        ["Teeth Whitening", "Professional teeth whitening", 30]
    ];

    services.forEach((service) => {
        db.run(
            `INSERT INTO services (name, description, duration)
             SELECT ?, ?, ?
             WHERE NOT EXISTS (
                 SELECT 1 FROM services WHERE name = ?
             )`,
            [...service, service[0]]
        );
    });

    console.log("Dentists and dental services added successfully!");
});
