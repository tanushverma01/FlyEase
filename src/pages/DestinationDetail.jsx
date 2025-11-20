import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import ImageGallery from '../components/ImageGallery';
import ContentTabs from '../components/ContentTabs';
import BackToTop from '../components/BackToTop';

const DestinationDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const destinationData = {
        1: {
            title: "Bali Paradise",
            subtitle: "The Island of Gods - Where culture meets natural beauty",
            heroImage: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
            images: [
                "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ],
            overview: {
                description: "Discover the Magic of Bali – The Island of Gods Bali is more than just a destination — it’s an experience that captivates the soul. This Indonesian paradise is a magical blend of culture, friendship, natural beauty, and adventure. From its sun-kissed beaches and lush rice terraces to majestic volcanic hills and ancient temples, Bali offers an unforgettable journey for every kind of traveler.Explore the island’s vibrant culture through traditional dance performances, local art markets, and colorful festivals. Unwind on pristine beaches like Seminyak, Nusa Dua, and Uluwatu, where golden sands meet turquoise waters. For the adventurous spirit, Bali’s towering volcanoes, hidden waterfalls, and thrilling water sports promise endless excitement.As the sun sets, immerse yourself in Bali’s legendary nightlife — from beach clubs and live music to rooftop bars with breathtaking ocean views. Every corner of Bali tells a story of peace, spirituality, and wonder.",
                quickFacts: {
                    country: "Indonesia",
                    language: "Bahasa Indonesia, Balinese",
                    currency: "Indonesian Rupiah (IDR)",
                    timeZone: "UTC+8",
                    bestFor: "Beach lovers, Culture enthusiasts, Adventure seekers"
                },
                packageInfo: {
                    price: 80000,
                    currency: '₹',
                    days: 7,
                    nights: 6,
                    maxPeople: 10
                }
            },
            highlights: [
                { icon: "fas fa-umbrella-beach", title: "Pristine Beaches", description: "White sand beaches and crystal clear waters perfect for surfing and relaxation." },
                { icon: "fas fa-hiking", title: "Volcanic Landscapes", description: "Hike up active volcanoes for breathtaking sunrise views." },
                { icon: "fas fa-place-of-worship", title: "Ancient Temples", description: "Discover thousands of Hindu temples with intricate architecture." },
                { icon: "fas fa-utensils", title: "Balinese Cuisine", description: "Savor authentic flavors from traditional warungs to fine dining." }
            ],
            travelTips: [
                { icon: "fas fa-passport", title: "Visa Requirements", description: "Visa-free entry for 169 countries. Check requirements before travel." },
                { icon: "fas fa-money-bill-wave", title: "Currency & Payments", description: "Carry cash for local markets. Credit cards accepted in major establishments." },
                { icon: "fas fa-bus", title: "Getting Around", description: "Use ride-hailing apps, rent scooters, or hire private drivers." },
                { icon: "fas fa-user-shield", title: "Safety Tips", description: "Generally safe. Be cautious in crowded areas and respect local customs." }
            ],
            bestTime: [
                { season: "Dry Season", period: "April - October", description: "Perfect for beach activities and outdoor adventures", rating: 5 },
                { season: "Shoulder Season", period: "March & November", description: "Fewer crowds, occasional showers", rating: 4 },
                { season: "Wet Season", period: "December - February", description: "Lush greenery, lower prices, more rainfall", rating: 3 }
            ]
        },
        2: {
            title: "Swiss Alps Adventure",
            subtitle: "Majestic mountains and pristine lakes in the heart of Europe",
            heroImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
            images: [
                "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1594736797933-d0401ba94693?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1578632749014-ca77efd052eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1569336415961-0635679f5dc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1599661048171-5d5c0ce63c13?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ],
            overview: {
                description: "Experience the Majestic Beauty of the Swiss Alps Embark on an unforgettable journey to the heart of Switzerland, where nature’s grandeur unfolds in every direction. The Swiss Alps offer a mesmerizing blend of breathtaking mountain views, crystal-clear lakes, and charming alpine villages that seem straight out of a fairytale.Whether you’re an adventure seeker chasing the thrill of skiing, hiking, or paragliding, or a nature lover looking to soak in the serenity of snow-capped peaks and emerald valleys, Switzerland promises an experience like no other.Explore picturesque towns like Zermatt, Interlaken, and Lucerne, where traditional Swiss hospitality meets world-class comfort. Cruise along sparkling lakes, ride scenic mountain trains, and indulge in authentic Swiss cuisine surrounded by breathtaking views.From sunrise over the Matterhorn to starlit nights in cozy chalets, every moment in the Swiss Alps feels timeless and magical. Come and discover the perfect harmony of adventure, tranquility, and natural beauty in one of the most enchanting destinations on Earth.",
                quickFacts: {
                    country: "Switzerland",
                    language: "German, French, Italian, Romansh",
                    currency: "Swiss Franc (CHF)",
                    timeZone: "UTC+1",
                    bestFor: "Mountain lovers, Adventure seekers, Photography enthusiasts"
                },
                packageInfo: {
                    price: 115000,
                    currency: '₹',
                    days: 5,
                    nights: 4,
                    maxPeople: 8
                }
            },
            highlights: [
                { icon: "fas fa-mountain", title: "Matterhorn Views", description: "Witness the iconic Matterhorn peak and stunning alpine scenery." },
                { icon: "fas fa-snowflake", title: "Glacier Paradise", description: "Visit Europe's highest glacier palace at 3,883 meters." },
                { icon: "fas fa-train", title: "Scenic Railways", description: "Experience world's most beautiful train journeys through mountains." },
                { icon: "fas fa-water", title: "Crystal Lakes", description: "Cruise on pristine lakes surrounded by majestic mountains." }
            ],
            travelTips: [
                { icon: "fas fa-snowflake", title: "Weather Preparation", description: "Layer clothing - mountain weather changes rapidly throughout the day." },
                { icon: "fas fa-train", title: "Swiss Travel Pass", description: "Consider Swiss Travel Pass for unlimited travel on public transport." },
                { icon: "fas fa-hiking", title: "Mountain Safety", description: "Always check weather conditions before hiking and follow marked trails." },
                { icon: "fas fa-money-bill", title: "Cost Planning", description: "Switzerland is expensive - budget accordingly for meals and activities." }
            ],
            bestTime: [
                { season: "Summer", period: "June - September", description: "Perfect for hiking, mountain activities, and clear views", rating: 5 },
                { season: "Spring/Autumn", period: "April-May & October", description: "Fewer crowds, pleasant weather, some attractions may be closed", rating: 4 },
                { season: "Winter", period: "December - March", description: "Ski season, snowy landscapes, some hiking trails closed", rating: 4 }
            ]
        },
        3: {
            title: "Thailand Islands",
            subtitle: "Tropical paradise with turquoise waters and vibrant culture",
            heroImage: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
            images: [
                "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1589394815804-964ed0e2ce6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ],
            overview: {
                description: "Discover the enchanting beauty of Thailand’s stunning islands, where white sandy beaches, crystal-clear turquoise waters, and vibrant marine life create the ultimate tropical escape. From the world-famous Phi Phi Islands to the tranquil shores of Krabi, every corner of Thailand’s coastline offers a unique blend of adventure, relaxation, and natural wonder. Dive into colorful coral reefs, sail across glittering seas, or unwind beneath swaying palm trees as the golden sun sets over the horizon. Whether you’re seeking thrilling water sports, romantic beachside moments, or simply a serene getaway, Thailand promises an unforgettable island experience filled with warmth, culture, and paradise-like beauty.",
                quickFacts: {
                    country: "Thailand",
                    language: "Thai",
                    currency: "Thai Baht (THB)",
                    timeZone: "UTC+7",
                    bestFor: "Beach lovers, Divers, Island hoppers"
                },
                packageInfo: {
                    price: 96000,
                    currency: '₹',
                    days: 10,
                    nights: 9,
                    maxPeople: 12
                }
            },
            highlights: [
                { icon: "fas fa-ship", title: "Island Hopping", description: "Explore multiple islands including Phi Phi, James Bond, and Similan Islands." },
                { icon: "fas fa-fish", title: "Marine Life", description: "Snorkel and dive in crystal waters teeming with colorful fish and coral." },
                { icon: "fas fa-umbrella-beach", title: "Pristine Beaches", description: "Relax on world-famous beaches with powdery white sand." },
                { icon: "fas fa-utensils", title: "Thai Cuisine", description: "Savor authentic Thai food from street markets to beachfront restaurants." }
            ],
            travelTips: [
                { icon: "fas fa-sun", title: "Sun Protection", description: "Use strong sunscreen and stay hydrated in the tropical climate." },
                { icon: "fas fa-swimmer", title: "Marine Safety", description: "Follow safety instructions for water activities and respect marine life." },
                { icon: "fas fa-money-bill-wave", title: "Cash is King", description: "Carry cash for island visits as ATMs may be limited." },
                { icon: "fas fa-clock", title: "Island Time", description: "Embrace the relaxed pace - things move slower on the islands." }
            ],
            bestTime: [
                { season: "Dry Season", period: "November - April", description: "Perfect weather with calm seas for island hopping", rating: 5 },
                { season: "Shoulder Season", period: "May & October", description: "Occasional showers, fewer tourists, lower prices", rating: 4 },
                { season: "Monsoon Season", period: "June - September", description: "Heavy rainfall, rough seas, some islands inaccessible", rating: 2 }
            ]
        },
        4: {
            title: "Vive La France",
            subtitle: "Romance, art, and history in the heart of Europe",
            heroImage: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
            images: [
                "https://images.unsplash.com/photo-1431274172761-fca41d930114?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1543349689-9a4d426bee8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1431274172761-fca41d930114?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ],
            overview: {
                description: "Sure! Here’s the clean version of your France description — no stars, no formatting marks, just plain text:Experience the timeless romance and elegance of France, a country that enchants every traveler with its art, culture, and charm. Stroll through the artistic streets of Paris, where the Eiffel Tower, Louvre Museum, and cozy cafés capture the very essence of sophistication and love. Venture beyond the capital to the sun-kissed vineyards of Provence, the lavender-scented countryside, and the glamorous French Riviera, where azure waters meet golden sands. Indulge in world-class museums, exquisite cuisine, and breathtaking architecture that tell stories of history and passion at every corner. From savoring flaky croissants in Parisian boulangeries to wine tasting amid rolling vineyards, France offers a sensory journey like no other. Whether you seek artistic inspiration, cultural exploration, or romantic escapes, France promises an unforgettable experience steeped in beauty, luxury, and timeless allure.",
                quickFacts: {
                    country: "France",
                    language: "French",
                    currency: "Euro (€)",
                    timeZone: "UTC+1",
                    bestFor: "Romantic getaways, Art lovers, Food enthusiasts"
                },
                packageInfo: {
                    price: 105000,
                    currency: '₹',
                    days: 6,
                    nights: 5,
                    maxPeople: 15
                }
            },
            highlights: [
                { icon: "fas fa-landmark", title: "Eiffel Tower", description: "Visit the iconic symbol of Paris with breathtaking city views." },
                { icon: "fas fa-palette", title: "Louvre Museum", description: "Explore the world's largest art museum and see the Mona Lisa." },
                { icon: "fas fa-wine-bottle", title: "Wine Tasting", description: "Sample exquisite French wines in picturesque vineyards." },
                { icon: "fas fa-utensils", title: "French Cuisine", description: "Indulge in gourmet meals at authentic French bistros and cafes." }
            ],
            travelTips: [
                { icon: "fas fa-language", title: "Basic French", description: "Learn basic French phrases - locals appreciate the effort." },
                { icon: "fas fa-train", title: "Public Transport", description: "Use the efficient metro system in cities and high-speed trains between cities." },
                { icon: "fas fa-credit-card", title: "Payment Methods", description: "Credit cards widely accepted, but carry some cash for small purchases." },
                { icon: "fas fa-bell", title: "Dining Times", description: "Restaurants have specific serving hours - plan meals accordingly." }
            ],
            bestTime: [
                { season: "Spring", period: "April - June", description: "Mild weather, blooming flowers, perfect for sightseeing", rating: 5 },
                { season: "Autumn", period: "September - October", description: "Pleasant temperatures, harvest season, fewer crowds", rating: 4 },
                { season: "Summer", period: "July - August", description: "Peak season, crowded attractions, higher prices", rating: 3 }
            ]
        },
        5: {
            title: "Maldives Luxury",
            subtitle: "Ultimate overwater paradise in the Indian Ocean",
            heroImage: "https://images.unsplash.com/photo-1590523541541-58ec358594ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
            images: [
                "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1590523541541-58ec358594ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1590523541541-58ec358594ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ],
            overview: {
                description: "Experience ultimate luxury in the Maldives, with pristine white-sand beaches, crystal-clear turquoise waters, and Discover the ultimate luxury escape in the Maldives, a breathtaking tropical paradise renowned for its pristine white-sand beaches, crystal-clear turquoise waters, and vibrant coral reefs. Stay in exclusive overwater bungalows that offer direct access to the ocean, stunning panoramic views, and unmatched privacy, making it an ideal destination for honeymooners, couples, and luxury seekers. Indulge in world-class dining experiences featuring fresh seafood and international cuisine, or unwind with rejuvenating spa treatments set against the serene backdrop of the Indian Ocean. Adventure enthusiasts can explore the underwater world through snorkeling, scuba diving, or take a scenic boat ride to spot playful dolphins and colorful marine life. From sunrise yoga on the beach to sunset cruises, every moment in the Maldives is designed to offer tranquility, romance, and unparalleled natural beauty. Combining comfort, elegance, and immersive experiences, the Maldives promises an unforgettable getaway where luxury meets the serene embrace of nature.exclusive overwater bungalows. Perfect for honeymooners and luxury seekers.",
                quickFacts: {
                    country: "Maldives",
                    language: "Dhivehi",
                    currency: "Maldivian Rufiyaa (MVR)",
                    timeZone: "UTC+5",
                    bestFor: "Honeymooners, Luxury travelers, Beach lovers"
                },
                packageInfo: {
                    price: 165000,
                    currency: '₹',
                    days: 4,
                    nights: 3,
                    maxPeople: 6
                }
            },
            highlights: [
                { icon: "fas fa-water", title: "Overwater Villas", description: "Stay in luxurious overwater bungalows with direct ocean access." },
                { icon: "fas fa-fish", title: "Marine Exploration", description: "Snorkel with manta rays and colorful tropical fish in clear waters." },
                { icon: "fas fa-sun", title: "Private Beaches", description: "Relax on exclusive private beaches with powder-soft white sand." },
                { icon: "fas fa-spa", title: "Luxury Spa", description: "Indulge in world-class spa treatments overlooking the ocean." }
            ],
            travelTips: [
                { icon: "fas fa-suitcase", title: "Packing Tips", description: "Light clothing, swimwear, and reef-safe sunscreen are essential." },
                { icon: "fas fa-swimmer", title: "Water Safety", description: "Be mindful of strong currents and always follow safety guidelines." },
                { icon: "fas fa-moon", title: "Resort Life", description: "Most activities and dining happen within your resort island." },
                { icon: "fas fa-heart", title: "Romantic Setup", description: "Inform resort staff for special romantic arrangements in advance." }
            ],
            bestTime: [
                { season: "Dry Season", period: "November - April", description: "Perfect weather with minimal rainfall, ideal for water activities", rating: 5 },
                { season: "Shoulder Season", period: "May & October", description: "Occasional brief showers, lower rates, good visibility", rating: 4 },
                { season: "Wet Season", period: "June - September", description: "Higher rainfall, possible storms, best for surfing", rating: 2 }
            ]
        },
        6: {
            title: "Bella Italia",
            subtitle: "Art, history, and culinary delights in the Mediterranean",
            heroImage: "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
            images: [
                "https://images.unsplash.com/photo-1543429259-02db2c7e6d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1543429259-02db2c7e6d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1543429259-02db2c7e6d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ],
            overview: {
                description: "Discover Italy's rich history, stunning art, and world-renowned cuisine. From the ancient ruins of Rome to the romantic canals of Venice Discover the timeless beauty and culture of Italy, a country steeped in history, art, and culinary excellence. Explore the ancient ruins of Rome, where every stone tells a story of a magnificent past, or wander through the romantic canals of Venice, experiencing gondola rides and charming bridges. Immerse yourself in the artistic treasures of Florence, home to masterpieces by Michelangelo and Leonardo da Vinci. Savor authentic Italian cuisine, from handmade pasta to wood-fired pizzas, paired with world-class wines. Stroll through the rolling hills and vineyards of Tuscany, enjoy scenic landscapes, and experience the warm hospitality of local towns. Italy promises a journey full of culture, romance, flavor, and unforgettable memories.and the rolling hills of Tuscany.",
                quickFacts: {
                    country: "Italy",
                    language: "Italian",
                    currency: "Euro (€)",
                    timeZone: "UTC+1",
                    bestFor: "History buffs, Food lovers, Art enthusiasts"
                },
                packageInfo: {
                    price: 70000,
                    currency: '₹',
                    days: 8,
                    nights: 7,
                    maxPeople: 10
                }
            },
            highlights: [
                { icon: "fas fa-history", title: "Ancient History", description: "Explore Roman ruins, Colosseum, and Pompeii archaeological sites." },
                { icon: "fas fa-pizza-slice", title: "Italian Cuisine", description: "Enjoy authentic pasta, pizza, gelato, and regional specialties." },
                { icon: "fas fa-palette", title: "Renaissance Art", description: "See masterpieces by Michelangelo, Da Vinci, and Raphael." },
                { icon: "fas fa-train", title: "Scenic Countryside", description: "Visit picturesque Tuscany vineyards and charming coastal towns." }
            ],
            travelTips: [
                { icon: "fas fa-clock", title: "Siesta Time", description: "Many shops close in afternoon - plan activities around siesta hours." },
                { icon: "fas fa-ticket-alt", title: "Museum Bookings", description: "Book major attractions online in advance to avoid long queues." },
                { icon: "fas fa-walking", title: "Comfortable Shoes", description: "You'll do lots of walking on cobblestone streets and hills." },
                { icon: "fas fa-glass-cheers", title: "Dining Culture", description: "Dinner starts late - restaurants open around 7:30-8:00 PM." }
            ],
            bestTime: [
                { season: "Spring", period: "April - June", description: "Pleasant weather, blooming flowers, perfect for sightseeing", rating: 5 },
                { season: "Autumn", period: "September - October", description: "Mild temperatures, harvest season, fewer crowds", rating: 4 },
                { season: "Summer", period: "July - August", description: "Hot and crowded, but vibrant festivals and beach weather", rating: 3 }
            ]
        },

        7: {
            title: "Japanese Heritage",
            subtitle: "Ancient traditions meet modern innovation in the Land of the Rising Sun",
            heroImage: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
            images: [
                "https://images.unsplash.com/photo-1540959733332-57a71c6d0c41?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1540959733332-57a71c6d0c41?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ],
            overview: {
                description: "Experience Japan’s perfect blend of ancient traditions and modern innovation. Wander through serene temples, tranquil gardens, and streets lined with cherry blossoms, soaking in centuries-old culture and spiritual heritage. In contrast, explore bustling cities like Tokyo and Osaka, alive with neon lights, vibrant markets, and futuristic architecture. Travel swiftly on iconic bullet trains, enjoying scenic views of the countryside along the way. Delight in authentic Japanese cuisine, from sushi and ramen to street food favorites, while embracing the country’s unique customs and warm hospitality. Japan offers a captivating journey where timeless culture and cutting-edge modernity coexist in harmony, leaving every traveler inspired.",
                quickFacts: {
                    country: "Japan",
                    language: "Japanese",
                    currency: "Japanese Yen (¥)",
                    timeZone: "UTC+9",
                    bestFor: "Culture enthusiasts, Foodies, Technology lovers"
                },
                packageInfo: {
                    price: 125000,
                    currency: '₹',
                    days: 9,
                    nights: 8,
                    maxPeople: 12
                }
            },
            highlights: [
                { icon: "fas fa-torii-gate", title: "Ancient Temples", description: "Visit historic shrines and temples in Kyoto and Nara." },
                { icon: "fas fa-train", title: "Bullet Train Experience", description: "Ride the famous Shinkansen between major cities." },
                { icon: "fas fa-utensils", title: "Japanese Cuisine", description: "Savor sushi, ramen, and authentic Japanese delicacies." },
                { icon: "fas fa-city", title: "Modern Metropolis", description: "Explore Tokyo's futuristic districts and entertainment hubs." }
            ],
            travelTips: [
                { icon: "fas fa-shoe-prints", title: "Shoe Etiquette", description: "Remove shoes when entering temples, traditional inns, and some restaurants." },
                { icon: "fas fa-money-bill", title: "Cash Culture", description: "Carry cash as many places don't accept credit cards, especially outside cities." },
                { icon: "fas fa-train", title: "Transport Pass", description: "Get Japan Rail Pass for unlimited travel on JR lines (must purchase before arrival)." },
                { icon: "fas fa-bowling-ball", title: "Onsen Etiquette", description: "Follow proper bathing etiquette - wash before entering, no swimsuits in onsens." }
            ],
            bestTime: [
                { season: "Spring", period: "March - May", description: "Cherry blossom season, mild weather, perfect for sightseeing", rating: 5 },
                { season: "Autumn", period: "September - November", description: "Beautiful fall foliage, comfortable temperatures", rating: 4 },
                { season: "Summer", period: "June - August", description: "Hot and humid, rainy season in June-July, festival season", rating: 3 }
            ]
        },

        8: {
            title: "Greek Island Hopping",
            subtitle: "White-washed buildings and azure waters in the Aegean Sea",
            heroImage: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
            images: [
                "https://images.unsplash.com/photo-1539650116574-75c0c6d73f5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1539650116574-75c0c6d73f5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1539650116574-75c0c6d73f5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ],
            overview: {
                description: "Discover the magical Greek islands with their iconic white-washed buildings, blue domes, and crystal-clear waters. ExperDiscover the enchanting Greek islands, where iconic white-washed buildings and blue-domed churches overlook crystal-clear turquoise waters. Wander through charming villages, stroll along narrow cobblestone streets, and soak in breathtaking sunsets over the Aegean Sea. Explore ancient ruins and archaeological sites that tell stories of Greece’s rich history and mythology. Relax on pristine beaches, swim in the sparkling waters, or take a scenic boat ride between islands. Experience vibrant nightlife with lively tavernas, bars, and music that bring the islands to life after sunset. The Greek islands offer an unforgettable blend of culture, natural beauty, and lively atmosphere for every traveler.ience the perfect blend of ancient history, stunning landscapes, and vibrant nightlife.",
                quickFacts: {
                    country: "Greece",
                    language: "Greek",
                    currency: "Euro (€)",
                    timeZone: "UTC+2",
                    bestFor: "Beach lovers, History enthusiasts, Romantic getaways"
                },
                packageInfo: {
                    price: 88000,
                    currency: '₹',
                    days: 7,
                    nights: 6,
                    maxPeople: 10
                }
            },
            highlights: [
                { icon: "fas fa-ship", title: "Island Hopping", description: "Visit multiple islands including Santorini, Mykonos, and Crete." },
                { icon: "fas fa-history", title: "Ancient Ruins", description: "Explore archaeological sites and learn about Greek mythology." },
                { icon: "fas fa-umbrella-beach", title: "Stunning Beaches", description: "Relax on unique beaches with red and black volcanic sand." },
                { icon: "fas fa-utensils", title: "Mediterranean Cuisine", description: "Enjoy fresh seafood, olive oil, and traditional Greek dishes." }
            ],
            travelTips: [
                { icon: "fas fa-sun", title: "Sun Protection", description: "Strong Mediterranean sun - use high SPF sunscreen and hats." },
                { icon: "fas fa-ferry", title: "Ferry Schedules", description: "Check ferry timetables in advance as they can change frequently." },
                { icon: "fas fa-euro-sign", title: "Cash Payments", description: "Many islands prefer cash, especially in smaller establishments." },
                { icon: "fas fa-clock", title: "Greek Time", description: "Embrace the relaxed pace - dinner typically starts after 9 PM." }
            ],
            bestTime: [
                { season: "Shoulder Season", period: "May & September", description: "Perfect weather, fewer crowds, ideal for island hopping", rating: 5 },
                { season: "Summer", period: "June - August", description: "Peak season, vibrant nightlife, crowded but great beach weather", rating: 4 },
                { season: "Spring/Autumn", period: "April & October", description: "Mild weather, some facilities may be closed", rating: 3 }
            ]
        },

        9: {
            title: "Australian Outback",
            subtitle: "Rugged wilderness and natural wonders down under",
            heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
            images: [
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ],
            overview: {
                description: "Experience the raw beauty of Australia's Outback, from the iconic Uluru to the vast red deserts and unique wildlife. Discover Experience the rugged beauty of Australia’s Outback, where vast red deserts stretch as far as the eye can see and iconic landmarks like Uluru stand majestically against the horizon. Encounter unique wildlife, from kangaroos and emus to colorful bird species, thriving in this untamed landscape. Immerse yourself in ancient Aboriginal culture through storytelling, art, and guided tours that reveal the deep spiritual connection to the land. Explore dramatic gorges, rocky ranges, and hidden waterholes, each offering breathtaking scenery. The Australian Outback promises an unforgettable adventure, combining natural wonders, cultural richness, and the awe-inspiring vastness of one of the world’s most extraordinary landscapes.ancient Aboriginal culture and breathtaking natural landscapes.",
                quickFacts: {
                    country: "Australia",
                    language: "English",
                    currency: "Australian Dollar (AUD)",
                    timeZone: "UTC+8 to UTC+10",
                    bestFor: "Adventure seekers, Nature lovers, Photography enthusiasts"
                },
                packageInfo: {
                    price: 142000,
                    currency: '₹',
                    days: 11,
                    nights: 10,
                    maxPeople: 8
                }
            },
            highlights: [
                { icon: "fas fa-mountain", title: "Uluru Experience", description: "Witness sunrise and sunset over the sacred Uluru rock formation." },
                { icon: "fas fa-fish", title: "Great Barrier Reef", description: "Snorkel in the world's largest coral reef system." },
                { icon: "fas fa-paw", title: "Unique Wildlife", description: "See kangaroos, koalas, and other Australian native animals." },
                { icon: "fas fa-hiking", title: "Outback Adventures", description: "Explore Kings Canyon, Kata Tjuta, and vast desert landscapes." }
            ],
            travelTips: [
                { icon: "fas fa-sun", title: "Sun Safety", description: "Australia has strong UV rays - wear hats, sunscreen, and sunglasses." },
                { icon: "fas fa-car", title: "Long Distances", description: "Be prepared for long drives between attractions in the Outback." },
                { icon: "fas fa-water", title: "Stay Hydrated", description: "Carry plenty of water, especially in desert regions." },
                { icon: "fas fa-map", title: "Remote Areas", description: "Download maps offline as mobile reception is limited in remote areas." }
            ],
            bestTime: [
                { season: "Dry Season", period: "May - September", description: "Pleasant temperatures, ideal for Outback exploration", rating: 5 },
                { season: "Shoulder Season", period: "April & October", description: "Good conditions, fewer tourists", rating: 4 },
                { season: "Wet Season", period: "November - March", description: "Hot and humid, possible road closures in Outback", rating: 2 }
            ]
        },

        10: {
            title: "Dubai Extravaganza",
            subtitle: "Ultra-modern luxury in the heart of the desert",
            heroImage: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
            images: [
                "https://images.unsplash.com/photo-1580651315530-69c8e0026377?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1580651315530-69c8e0026377?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1580651315530-69c8e0026377?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ],
            overview: {
                description: "Experience the uExperience the ultimate blend of luxury, innovation, and culture in Dubai, a city where futuristic skyscrapers rise alongside traditional Arabian heritage. Marvel at world-record landmarks like the Burj Khalifa, explore lavish shopping malls, and enjoy extravagant entertainment and dining experiences. Venture into the golden deserts for thrilling safaris, camel rides, and serene sunsets over rolling sand dunes. Discover vibrant souks, exquisite architecture, and modern attractions that showcase Dubai’s ambitious vision. Combining cutting-edge innovation with rich cultural traditions, Dubai offers an unforgettable journey filled with luxury, adventure, and unique experiences that captivate every traveler seeking glamour, excitement, and Arabian charm.ltimate luxury and innovation in Dubai, where futuristic architecture meets traditional Arabian culture. From world-record skyscrapers to golden deserts and lavish shopping malls.",
                quickFacts: {
                    country: "United Arab Emirates",
                    language: "Arabic",
                    currency: "UAE Dirham (AED)",
                    timeZone: "UTC+4",
                    bestFor: "Luxury travelers, Shopping enthusiasts, Adventure seekers"
                },
                packageInfo: {
                    price: 95000,
                    currency: '₹',
                    days: 5,
                    nights: 4,
                    maxPeople: 8
                }
            },
            highlights: [
                { icon: "fas fa-building", title: "Burj Khalifa", description: "Visit the world's tallest building and enjoy panoramic city views." },
                { icon: "fas fa-shopping-bag", title: "Luxury Shopping", description: "Explore the Dubai Mall and traditional gold souks." },
                { icon: "fas fa-camel", title: "Desert Safari", description: "Experience dune bashing, camel rides, and Bedouin culture." },
                { icon: "fas fa-tree", title: "Artificial Islands", description: "See the Palm Jumeirah and World Islands engineering marvels." }
            ],
            travelTips: [
                { icon: "fas fa-tshirt", title: "Dress Modestly", description: "Respect local culture by dressing modestly in public areas." },
                { icon: "fas fa-sun", title: "Heat Management", description: "Stay hydrated and plan indoor activities during peak afternoon heat." },
                { icon: "fas fa-handshake", title: "Cultural Etiquette", description: "Avoid public displays of affection and respect local customs." },
                { icon: "fas fa-taxi", title: "Transport", description: "Use taxis or metro - very walkable and efficient public transport." }
            ],
            bestTime: [
                { season: "Winter", period: "November - March", description: "Pleasant weather, perfect for outdoor activities and sightseeing", rating: 5 },
                { season: "Shoulder Season", period: "April & October", description: "Warm but manageable, fewer crowds", rating: 4 },
                { season: "Summer", period: "May - September", description: "Extremely hot and humid, mostly indoor activities", rating: 2 }
            ]
        },

        11: {
            title: "Canadian Rockies",
            subtitle: "Majestic mountains and emerald lakes in western Canada",
            heroImage: "https://images.unsplash.com/photo-1562602833-65b9465c59ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
            images: [
                "https://images.unsplash.com/photo-1562602833-65b9465c59ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1562602833-65b9465c59ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1562602833-65b9465c59ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ],
            overview: {
                description: "Discover the breathtaking beauty of the Canadian Rockies with their towering peaks, glacial lakes, and abundant wildlife. ExploDiscover the awe-inspiring beauty of the Canadian Rockies, where towering snow-capped peaks rise above crystal-clear glacial lakes and dense forests. Explore world-renowned national parks like Banff and Jasper, home to diverse wildlife including elk, bears, and eagles. Hike scenic trails, kayak on serene lakes, or take a leisurely drive along the Icefields Parkway to witness stunning vistas at every turn. Experience the tranquility of untouched wilderness, breathe in the fresh mountain air, and capture breathtaking landscapes that change with the seasons. The Canadian Rockies offer an unforgettable adventure, combining natural splendor, outdoor activities, and pristine environments for every nature enthusiast.re world-famous national parks and experience pristine wilderness.",
                quickFacts: {
                    country: "Canada",
                    language: "English, French",
                    currency: "Canadian Dollar (CAD)",
                    timeZone: "UTC-6 to UTC-8",
                    bestFor: "Nature lovers, Hikers, Photography enthusiasts"
                },
                packageInfo: {
                    price: 135000,
                    currency: '₹',
                    days: 8,
                    nights: 7,
                    maxPeople: 10
                }
            },
            highlights: [
                { icon: "fas fa-mountain", title: "Banff National Park", description: "Explore Canada's first national park with stunning mountain scenery." },
                { icon: "fas fa-water", title: "Lake Louise", description: "See the famous turquoise waters surrounded by glaciers." },
                { icon: "fas fa-car", title: "Icefields Parkway", description: "Drive one of the world's most scenic highways through the Rockies." },
                { icon: "fas fa-binoculars", title: "Wildlife Viewing", description: "Spot bears, elk, moose, and other Canadian wildlife in their natural habitat." }
            ],
            travelTips: [
                { icon: "fas fa-layer-group", title: "Layered Clothing", description: "Mountain weather changes quickly - dress in layers for all conditions." },
                { icon: "fas fa-bear", title: "Wildlife Safety", description: "Carry bear spray and make noise while hiking in bear country." },
                { icon: "fas fa-car", title: "Park Pass", description: "Purchase national park pass for entry to Banff, Jasper, and other parks." },
                { icon: "fas fa-sun", title: "Altitude Awareness", description: "Stay hydrated and take time to acclimatize to higher elevations." }
            ],
            bestTime: [
                { season: "Summer", period: "June - September", description: "All attractions accessible, best hiking conditions, wildlife active", rating: 5 },
                { season: "Shoulder Season", period: "May & October", description: "Fewer crowds, some trails may be snowy, lower prices", rating: 3 },
                { season: "Winter", period: "November - April", description: "Ski season, limited access to some areas, winter activities", rating: 4 }
            ]
        },

        12: {
            title: "Egyptian Wonders",
            subtitle: "Walk in the footsteps of pharaohs along the Nile",
            heroImage: "https://images.unsplash.com/photo-1589394815804-964ed0e2ce6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
            images: [
                "https://images.unsplash.com/photo-1589394815804-964ed0e2ce6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1539650116574-75c0c6d73f5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1589394815804-964ed0e2ce6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1539650116574-75c0c6d73f5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1589394815804-964ed0e2ce6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1539650116574-75c0c6d73f5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ],
            overview: {
                description: "Uncover the mysterUncover the timeless mysteries of ancient Egypt, a land of magnificent pyramids, grand temples, and the life-giving Nile River. Walk among the iconic Great Pyramid of Giza and the Sphinx, marveling at architectural feats that have endured for millennia. Explore ancient temples dedicated to pharaohs and deities, adorned with intricate carvings and hieroglyphics that tell fascinating stories of Egypt’s past. Cruise along the Nile to witness the landscapes that shaped civilizations, and immerse yourself in the rich culture, traditions, and legends that define this historic land. Egypt offers an unforgettable journey through thousands of years of history and archaeological wonders.ies of ancient Egypt with its magnificent pyramids, majestic temples, and the life-giving Nile River. Experience thousands of years of history and legendary archaeological wonders.",
                quickFacts: {
                    country: "Egypt",
                    language: "Arabic",
                    currency: "Egyptian Pound (EGP)",
                    timeZone: "UTC+2",
                    bestFor: "History buffs, Archaeology enthusiasts, Cultural explorers"
                },
                packageInfo: {
                    price: 78000,
                    currency: '₹',
                    days: 7,
                    nights: 6,
                    maxPeople: 15
                }
            },
            highlights: [
                { icon: "fas fa-monument", title: "Great Pyramids", description: "Marvel at the last surviving wonder of the ancient world in Giza." },
                { icon: "fas fa-ship", title: "Nile Cruise", description: "Sail the legendary Nile River between Luxor and Aswan." },
                { icon: "fas fa-landmark", title: "Valley of the Kings", description: "Explore ancient royal tombs and see King Tut's treasures." },
                { icon: "fas fa-history", title: "Karnak Temple", description: "Visit the largest ancient religious site in the world." }
            ],
            travelTips: [
                { icon: "fas fa-scarf", title: "Dress Appropriately", description: "Cover shoulders and knees, especially when visiting religious sites." },
                { icon: "fas fa-water", title: "Stay Hydrated", description: "Drink bottled water and protect yourself from the desert heat." },
                { icon: "fas fa-hands-helping", title: "Local Guides", description: "Hire reputable guides for historical sites to enhance your experience." },
                { icon: "fas fa-money-bill-wave", title: "Bargaining", description: "Negotiate prices in markets - it's expected and part of the culture." }
            ],
            bestTime: [
                { season: "Winter", period: "October - April", description: "Pleasant temperatures, ideal for sightseeing and outdoor activities", rating: 5 },
                { season: "Shoulder Season", period: "May & September", description: "Warm but manageable, fewer crowds", rating: 4 },
                { season: "Summer", period: "June - August", description: "Extremely hot, challenging for extensive outdoor exploration", rating: 2 }
            ]
        }
    };

    const data = destinationData[id] || destinationData[1];

    return (
        <div className="destination-detail">
            <Navigation />
            <HeroSection 
                title={data.title}
                subtitle={data.subtitle}
                backgroundImage={data.heroImage}
            />
            <ImageGallery images={data.images} />
            <ContentTabs 
                overview={data.overview}
                highlights={data.highlights}
                travelTips={data.travelTips}
                bestTime={data.bestTime}
            />
            <Footer />
            <BackToTop />
        </div>
    );
};

export default DestinationDetail;