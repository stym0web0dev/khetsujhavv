const { writeDb } = require('./utils/jsonDb');

const seedData = () => {
    try {
        console.log('🌱 Starting seed process...');

        const db = {
            market: [
                { crop: 'Wheat', price: 2125, market: 'Azadpur Mandi, Delhi', change: '+2%', date: new Date().toISOString() },
                { crop: 'Rice', price: 3500, market: 'Vashi APMC, Mumbai', change: '-1%', date: new Date().toISOString() },
                { crop: 'Maize', price: 1850, market: 'Gultekdi, Pune', change: '+0.5%', date: new Date().toISOString() },
                { crop: 'Soybean', price: 4200, market: 'Indore Mandi', change: '+1.5%', date: new Date().toISOString() },
                { crop: 'Mustard', price: 5400, market: 'Jaipur Mandi', change: '+3%', date: new Date().toISOString() }
            ],
            users: [], // Initial empty users collection
            schemes: [
                {
                    title: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
                    description: 'Financial benefit of Rs. 6000/- per year in three equal installments.',
                    eligibility: 'All landholding farmer families.',
                    link: 'https://pmkisan.gov.in/'
                },
                {
                    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
                    description: 'Insurance coverage and financial support to farmers in the event of failure of any of the notified crops.',
                    eligibility: 'Farmers growing notified crops in notified areas.',
                    link: 'https://pmfby.gov.in/'
                },
                {
                    title: 'Soil Health Card Scheme',
                    description: 'Government provides Soil Health Cards to farmers with crop-wise recommendations of nutrients.',
                    eligibility: 'All farmers.',
                    link: 'https://soilhealth.dac.gov.in/'
                }
            ],
            crops: [
                {
                    name: 'Wheat',
                    soil_type: 'Loamy',
                    season: 'Rabi',
                    advice: 'Requires cool weather for growth and warm weather for ripening. Best sown in November.',
                    imageUrl: 'https://via.placeholder.com/150?text=Wheat'
                },
                {
                    name: 'Rice (Paddy)',
                    soil_type: 'Clayey',
                    season: 'Kharif',
                    advice: 'Requires plenty of water and hot, humid climate. Best sown in June-July.',
                    imageUrl: 'https://via.placeholder.com/150?text=Rice'
                },
                {
                    name: 'Cotton',
                    soil_type: 'Black',
                    season: 'Kharif',
                    advice: 'Requires frost-free season and moderate rainfall.',
                    imageUrl: 'https://via.placeholder.com/150?text=Cotton'
                }
            ],
            pest_reports: []
        };

        writeDb(db);
        console.log('🎉 Database Seeded Successfully to data/db.json');
    } catch (error) {
        console.error('❌ Error importing data:', error);
    }
};

seedData();
