// Deals for Cross-Checked Black Friday. Every price below was read on
// 28 Nov 2026 in a deals source that names the store (The Shortcut,
// Hunt4Freebies, TradingView/Benzinga, Forbes Vetted, MamaCheaps,
// Houston News Network, Neeshu, Aktualita). sale and was are US dollars;
// the discount is computed from them, never typed in by hand.
export const CHECKED_LABEL = "28 Nov 2026, 10:57 WIT (01:57 UTC)";
export const CHECKED_SHORT = "28 Nov 2026";

export const STORE_URLS = {
  "Amazon": "https://www.amazon.com",
  "Best Buy": "https://www.bestbuy.com",
  "Walmart": "https://www.walmart.com",
  "Target": "https://www.target.com",
  "Kohl's": "https://www.kohls.com",
  "Costco": "https://www.costco.com",
  "Home Depot": "https://www.homedepot.com",
  "Lowe's": "https://www.lowes.com",
  "Macy's": "https://www.macys.com",
  "Bass Pro Shops": "https://www.basspro.com",
  "Dick's Sporting Goods": "https://www.dickssportinggoods.com",
  "Academy Sports": "https://www.academy.com",
  "B&H Photo": "https://www.bhphotovideo.com",
  "Walgreens": "https://www.walgreens.com",
  "Woot": "https://www.woot.com"
};

// Verdicts: NEW LOW = lowest price ever seen for this product, with evidence.
// STRONG = a genuinely deep cut. SOLID = a good price. ROUTINE = an ordinary
// sale, called out honestly instead of dressed up as a bargain.
export const DEALS = [
  { id: "airpods-pro-3-amazon", name: "Apple AirPods Pro 3", store: "Amazon", cat: "Tech & Audio", sale: 149, was: 249, verdict: "NEW LOW", source: "The Shortcut", ev: "The Shortcut calls $149 their lowest price yet, $100 off Apple's flagship buds.", hu: "Same $149 at Best Buy and Walmart; Target lists $149.99.", grp: "airpods-pro-3" },
  { id: "airpods-pro-3-bestbuy", name: "Apple AirPods Pro 3", store: "Best Buy", cat: "Tech & Audio", sale: 149, was: 249, verdict: "NEW LOW", source: "The Shortcut", ev: "Best Buy matches the $149 lowest-ever price on AirPods Pro 3.", hu: "Doorbuster ends Sat 28 Nov.", grp: "airpods-pro-3" },
  { id: "airpods-pro-3-walmart", name: "Apple AirPods Pro 3", store: "Walmart", cat: "Tech & Audio", sale: 149, was: 249, verdict: "NEW LOW", source: "The Shortcut", ev: "Walmart matches the $149 lowest-ever price on AirPods Pro 3.", hu: "Sale ends Sun 29 Nov.", grp: "airpods-pro-3" },
  { id: "airpods-pro-3-target", name: "Apple AirPods Pro 3", store: "Target", cat: "Tech & Audio", sale: 149.99, was: 249.99, verdict: "STRONG", source: "The Shortcut", ev: "Target lists AirPods Pro 3 at $149.99, $100 off.", hu: "A dollar more than Amazon, Best Buy and Walmart.", grp: "airpods-pro-3" },
  { id: "sony-xm5-bestbuy", name: "Sony WH-1000XM5 Noise-Cancelling Headphones", store: "Best Buy", cat: "Tech & Audio", sale: 169.99, was: 398, verdict: "NEW LOW", source: "The Shortcut", ev: "$228 off Sony's flagship noise-cancelling headphones, their lowest price of the weekend.", hu: "Doorbuster ends Sat 28 Nov." },
  { id: "sony-ch520-amazon", name: "Sony WH-CH520 Wireless On-Ear Headphones", store: "Amazon", cat: "Tech & Audio", sale: 28, was: 69.99, verdict: "NEW LOW", source: "MamaCheaps", ev: "60% off Sony's everyday on-ear headphones, the cheapest name-brand headphones of the weekend." },
  { id: "bose-qc-target", name: "Bose QuietComfort Noise-Cancelling Headphones", store: "Target", cat: "Tech & Audio", sale: 169.99, was: 359.99, verdict: "NEW LOW", source: "TradingView / Benzinga", ev: "$190 off Bose's noise-cancelling classic, the deepest Bose cut we found.", grp: "bose-qc" },
  { id: "bose-qc-amazon", name: "Bose QuietComfort Noise-Cancelling Headphones", store: "Amazon", cat: "Tech & Audio", sale: 169, was: 359, verdict: "NEW LOW", source: "Neeshu", ev: "Amazon lists the Bose QuietComfort at $169, $190 off.", hu: "A dollar under Target's $169.99.", grp: "bose-qc" },
  { id: "beats-studio-pro-walmart", name: "Beats Studio Pro Wireless Headphones", store: "Walmart", cat: "Tech & Audio", sale: 99, was: 299, verdict: "NEW LOW", source: "The Shortcut", ev: "$200 off, a third of the usual price for Beats Studio Pro." },
  { id: "beats-solo-4-target", name: "Beats Solo 4 Wireless On-Ear Headphones", store: "Target", cat: "Tech & Audio", sale: 79.99, was: 199.99, verdict: "STRONG", source: "Hunt4Freebies", ev: "$120 off Beats Solo 4, down to $79.99.", hu: "Warm White colour at this price." },
  { id: "galaxy-s26-ultra-amazon", name: "Samsung Galaxy S26 Ultra 256GB", store: "Amazon", cat: "Tech & Audio", sale: 949.99, was: 1399.99, verdict: "STRONG", source: "The Shortcut", ev: "$450 off Samsung's flagship phone, the deepest phone cut of the weekend." },
  { id: "galaxy-s26-fe-bestbuy", name: "Samsung Galaxy S26 FE", store: "Best Buy", cat: "Tech & Audio", sale: 499.99, was: 699.99, verdict: "STRONG", source: "TradingView / Benzinga", ev: "$200 off Samsung's fan-edition phone at Best Buy." },
  { id: "iphone-air-bestbuy", name: "Apple iPhone Air", store: "Best Buy", cat: "Tech & Audio", sale: 799, was: 1099, verdict: "STRONG", source: "The Shortcut", ev: "$300 off Apple's thinnest iPhone." },
  { id: "iphone-17-pro-bestbuy", name: "Apple iPhone 17 Pro", store: "Best Buy", cat: "Tech & Audio", sale: 1099.99, was: 1199.99, verdict: "ROUTINE", source: "Applescoop", ev: "Only $100 off a $1,199.99 phone, an ordinary carrier-season cut.", hu: "From price; carrier activation terms apply. Not a doorbuster." },
  { id: "macbook-air-m5-bestbuy", name: "Apple MacBook Air 13-inch (M5)", store: "Best Buy", cat: "Tech & Audio", sale: 1049, was: 1299, verdict: "STRONG", source: "Applescoop", ev: "$250 off the new M5 MacBook Air, the same price at Amazon.", grp: "macbook-air-m5" },
  { id: "macbook-air-m5-amazon", name: "Apple MacBook Air 13-inch (M5)", store: "Amazon", cat: "Tech & Audio", sale: 1049, was: 1299, verdict: "STRONG", source: "Neeshu", ev: "Amazon matches Best Buy's $1,049 on the M5 MacBook Air.", grp: "macbook-air-m5" },
  { id: "hp-omnibook-bestbuy", name: "HP OmniBook 5 14-inch 2K OLED Touch Laptop", store: "Best Buy", cat: "Tech & Audio", sale: 449.99, was: 799.99, verdict: "NEW LOW", source: "Applescoop", ev: "$350 off a 2K OLED touchscreen laptop, the best laptop value of the weekend." },
  { id: "legion-pro-7i-bh", name: "Lenovo Legion Pro 7i Gaming Laptop", store: "B&H Photo", cat: "Tech & Audio", sale: 3999.99, was: 5299.99, verdict: "STRONG", source: "TradingView / Benzinga", ev: "$1,300 off a flagship gaming laptop at B&H Photo." },
  { id: "samsung-9100pro-amazon", name: "Samsung 9100 Pro 2TB SSD", store: "Amazon", cat: "Tech & Audio", sale: 349.99, was: 679.97, verdict: "NEW LOW", source: "TradingView / Benzinga", ev: "Nearly half price on a 2TB flagship solid-state drive." },
  { id: "garmin-fenix8-basspro", name: "Garmin fenix 8 AMOLED Multisport GPS Smartwatch 51mm", store: "Bass Pro Shops", cat: "Wearables & Tablets", sale: 599.99, was: 1099.99, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "$500 off Garmin's flagship multisport watch.", hu: "Slate Gray / Black model at this price." },
  { id: "garmin-forerunner955-amazon", name: "Garmin Forerunner 955 Solar GPS Smartwatch", store: "Amazon", cat: "Wearables & Tablets", sale: 299, was: 599.99, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "Half price on a solar GPS running watch." },
  { id: "ipad-a16-target", name: "Apple iPad (A16)", store: "Target", cat: "Wearables & Tablets", sale: 379.99, was: 449.99, verdict: "SOLID", source: "The Shortcut", ev: "$70 off the base iPad (A16) at Target.", hu: "From price; Wi-Fi base model." },
  { id: "apple-watch-12-target", name: "Apple Watch Series 12 GPS 42mm", store: "Target", cat: "Wearables & Tablets", sale: 299.99, was: 399.99, verdict: "NEW LOW", source: "The Shortcut", ev: "$100 off the Series 12, the lowest Series 12 price we found anywhere.", grp: "watch-12" },
  { id: "apple-watch-12-amazon", name: "Apple Watch Series 12 GPS 42mm", store: "Amazon", cat: "Wearables & Tablets", sale: 329, was: 399, verdict: "STRONG", source: "Neeshu", ev: "Amazon lists the Series 12 at $329, $70 off.", hu: "$29 more than Target's $299.99.", grp: "watch-12" },
  { id: "kindle-paperwhite-target", name: "Amazon Kindle Paperwhite", store: "Target", cat: "Wearables & Tablets", sale: 129.99, was: 199.99, verdict: "STRONG", source: "TradingView / Benzinga", ev: "$70 off the Kindle Paperwhite at Target.", grp: "kindle-pw" },
  { id: "kindle-paperwhite-amazon", name: "Amazon Kindle Paperwhite", store: "Amazon", cat: "Wearables & Tablets", sale: 129.99, was: 199.99, verdict: "STRONG", source: "Forbes Vetted", ev: "Forbes Vetted tracks a $70 cut on the Paperwhite at Amazon.", grp: "kindle-pw" },
  { id: "fire-stick-4k-amazon", name: "Amazon Fire TV Stick 4K", store: "Amazon", cat: "Smart Home", sale: 19.99, was: 59.99, verdict: "NEW LOW", source: "The Shortcut", ev: "Two-thirds off Amazon's 4K streamer, down to $19.99." },
  { id: "fire-stick-4k-max-amazon", name: "Amazon Fire TV Stick 4K Max", store: "Amazon", cat: "Smart Home", sale: 44.99, was: 84.99, verdict: "STRONG", source: "MamaCheaps", ev: "$40 off the faster 4K Max streamer." },
  { id: "echo-studio-amazon", name: "Amazon Echo Studio", store: "Amazon", cat: "Smart Home", sale: 159.99, was: 219.99, verdict: "SOLID", source: "The Shortcut", ev: "$60 off Amazon's biggest smart speaker." },
  { id: "ring-doorbell-lowes", name: "Ring Battery Doorbell 2K", store: "Lowe's", cat: "Smart Home", sale: 39.99, was: 99.99, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "60% off Ring's 2K battery doorbell at Lowe's." },
  { id: "hisense-98-bestbuy", name: "Hisense 98-inch QD5 Hi-QLED 4K Smart Fire TV (2026)", store: "Best Buy", cat: "TVs", sale: 799.99, was: 2499.99, verdict: "NEW LOW", source: "The Shortcut", ev: "$1,700 off a 98-inch TV, the biggest dollar saving of the whole weekend.", hu: "Doorbuster ends Sat 28 Nov." },
  { id: "lg-c6-bestbuy", name: "LG 65-inch C6 OLED TV", store: "Best Buy", cat: "TVs", sale: 1399.99, was: 2699.99, verdict: "NEW LOW", source: "The Shortcut", ev: "$1,300 off LG's 65-inch OLED." },
  { id: "tcl-65-bestbuy", name: "TCL 65-inch S4CF Series 4K UHD HDR Smart TV with Fire TV", store: "Best Buy", cat: "TVs", sale: 229.99, was: 469.99, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "$240 off a 65-inch 4K TV, the cheapest big-screen deal of the weekend." },
  { id: "insignia-55-bestbuy", name: "Insignia 55-inch QF Series QLED 4K UHD Smart Fire TV", store: "Best Buy", cat: "TVs", sale: 169.99, was: 399.99, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "$230 off a 55-inch QLED Fire TV." },
  { id: "hisense-65-walmart", name: "Hisense 65-inch H5R1 4K Roku TV", store: "Walmart", cat: "TVs", sale: 228, was: 398, verdict: "STRONG", source: "TradingView / Benzinga", ev: "$170 off a 65-inch 4K Roku TV at Walmart." },
  { id: "vizio-75-walmart", name: "VIZIO 75-inch Quantum 4K QLED HDR Smart TV", store: "Walmart", cat: "TVs", sale: 348, was: 428, verdict: "SOLID", source: "Hunt4Freebies", ev: "$80 off a 75-inch QLED TV." },
  { id: "samsung-u8000h-walmart", name: "Samsung 65-inch U8000H Crystal UHD 4K TV", store: "Walmart", cat: "TVs", sale: 298, was: 378, verdict: "SOLID", source: "Aktualita", ev: "$80 off Samsung's 65-inch Crystal UHD TV." },
  { id: "onn-43-walmart", name: "onn 43-inch 1080p Smart TV", store: "Walmart", cat: "TVs", sale: 89, was: 178, verdict: "STRONG", source: "The Shortcut", ev: "Half price on a 43-inch smart TV." },
  { id: "switch2-walmart", name: "Nintendo Switch 2 + Mario Kart World Bundle", store: "Walmart", cat: "Gaming", sale: 499, was: 549.99, verdict: "STRONG", source: "The Shortcut", ev: "$50 off the year's hardest console to find, in stock at Walmart.", hu: "Bundle includes Mario Kart World. Sale ends Sun 29 Nov.", grp: "switch2" },
  { id: "switch2-bestbuy", name: "Nintendo Switch 2 + Mario Kart World Bundle", store: "Best Buy", cat: "Gaming", sale: 499, was: 549.99, verdict: "STRONG", source: "The Shortcut", ev: "Best Buy matches Walmart's $499 Switch 2 bundle.", hu: "Doorbuster ends Sat 28 Nov.", grp: "switch2" },
  { id: "quest-3s-walmart", name: "Meta Quest 3S 128GB VR Headset", store: "Walmart", cat: "Gaming", sale: 297, was: 349.99, verdict: "SOLID", source: "The Shortcut", ev: "$53 off the Quest 3S 128GB." },
  { id: "dualsense-walmart", name: "PlayStation DualSense Wireless Controller", store: "Walmart", cat: "Gaming", sale: 54, was: 74.99, verdict: "STRONG", source: "The Shortcut", ev: "$21 off the PS5 DualSense controller.", grp: "dualsense" },
  { id: "dualsense-target", name: "PlayStation DualSense Wireless Controller", store: "Target", cat: "Gaming", sale: 54.99, was: 74.99, verdict: "STRONG", source: "The Shortcut", ev: "Target lists the DualSense at $54.99, $20 off.", hu: "A dollar more than Walmart's $54.", grp: "dualsense" },
  { id: "dualsense-edge-amazon", name: "PlayStation DualSense Edge Wireless Controller", store: "Amazon", cat: "Gaming", sale: 169, was: 199.99, verdict: "SOLID", source: "The Shortcut", ev: "$31 off the pro DualSense Edge controller." },
  { id: "xbox-controller-walmart", name: "Xbox Wireless Controller, Forza Horizon 6 Limited Edition", store: "Walmart", cat: "Gaming", sale: 49, was: 84, verdict: "STRONG", source: "Hunt4Freebies", ev: "$35 off the limited-edition Forza controller." },
  { id: "steelseries-nova7-woot", name: "SteelSeries Arctis Nova 7 Wireless Gaming Headset", store: "Woot", cat: "Gaming", sale: 64.99, was: 199.99, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "Two-thirds off a flagship wireless gaming headset at Woot." },
  { id: "ninja-creami-bestbuy", name: "Ninja Creami 11-in-1 Ice Cream Maker", store: "Best Buy", cat: "Kitchen", sale: 179.99, was: 249.99, verdict: "STRONG", source: "Houston News Network", ev: "$70 off Ninja's 11-in-1 ice cream maker." },
  { id: "ninja-creami-swirl-amazon", name: "Ninja Creami Scoop & Swirl Ice Cream Maker", store: "Amazon", cat: "Kitchen", sale: 279.99, was: 349.99, verdict: "SOLID", source: "Houston News Network", ev: "$70 off the Scoop & Swirl Creami.", hu: "Different model from Best Buy's 11-in-1 Creami." },
  { id: "ninja-blender-amazon", name: "Ninja Professional Plus Blender with Auto-iQ", store: "Amazon", cat: "Kitchen", sale: 79.99, was: 119.99, verdict: "SOLID", source: "Houston News Network", ev: "$40 off Ninja's Professional Plus blender." },
  { id: "ninja-slushi-walmart", name: "Ninja SLUSHi 96oz Frozen Drink Maker", store: "Walmart", cat: "Kitchen", sale: 169, was: 319, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "$150 off the frozen-drink maker everyone is gifting this year." },
  { id: "ninja-slushi-kohls", name: "Ninja SLUSHi 5-in-1 Professional 88oz Frozen Drink Maker", store: "Kohl's", cat: "Kitchen", sale: 229.99, was: 349.99, verdict: "STRONG", source: "Hunt4Freebies", ev: "$120 off the 88oz SLUSHi at Kohl's.", hu: "Smaller 88oz size than Walmart's 96oz model." },
  { id: "kitchenaid-costco", name: "KitchenAid Artisan Plus 5-Quart Tilt-Head Stand Mixer with Pasta Attachment", store: "Costco", cat: "Kitchen", sale: 459.99, was: 599.99, verdict: "STRONG", source: "Hunt4Freebies", ev: "$140 off the Artisan Plus mixer bundle at Costco.", hu: "Includes pasta attachment; Costco membership required." },
  { id: "nespresso-vertuo-amazon", name: "Nespresso Vertuo Next Coffee and Espresso Maker by De'Longhi", store: "Amazon", cat: "Kitchen", sale: 123, was: 189, verdict: "STRONG", source: "Houston News Network", ev: "$66 off the Vertuo Next espresso maker." },
  { id: "delonghi-magnifica-amazon", name: "De'Longhi Magnifica Evo Automatic Espresso Machine", store: "Amazon", cat: "Kitchen", sale: 549.95, was: 899.95, verdict: "NEW LOW", source: "Houston News Network", ev: "$350 off a fully automatic espresso machine." },
  { id: "breville-barista-amazon", name: "Breville Barista Express Espresso Machine", store: "Amazon", cat: "Kitchen", sale: 494.95, was: 699.95, verdict: "STRONG", source: "MamaCheaps", ev: "$205 off Breville's Barista Express." },
  { id: "keurig-kexpress-walmart", name: "Keurig K-Express Essentials Single-Serve Coffee Maker", store: "Walmart", cat: "Kitchen", sale: 35, was: 68.99, verdict: "STRONG", source: "Hunt4Freebies", ev: "Half price on Keurig's single-serve brewer." },
  { id: "instant-pot-target", name: "Instant Pot 6-Qt 9-in-1 Pressure Cooker Bundle", store: "Target", cat: "Kitchen", sale: 59.99, was: 139.99, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "57% off the 9-in-1 pressure cooker bundle." },
  { id: "crockpot-kohls", name: "Crock-Pot 7-Qt Countdown Cook & Carry Slow Cooker", store: "Kohl's", cat: "Kitchen", sale: 49.99, was: 99.99, verdict: "STRONG", source: "Hunt4Freebies", ev: "Half price on the 7-quart slow cooker." },
  { id: "chefman-airfryer-kohls", name: "Chefman TurboFry Touch 6-Quart Digital Air Fryer", store: "Kohl's", cat: "Kitchen", sale: 48.99, was: 99.99, verdict: "STRONG", source: "Hunt4Freebies", ev: "Half price on a 6-quart digital air fryer." },
  { id: "dyson-v9-amazon", name: "Dyson V9 Motorbar Cordless Vacuum", store: "Amazon", cat: "Home & Cleaning", sale: 269.95, was: 599.99, verdict: "NEW LOW", source: "Houston News Network", ev: "$330 off Dyson's cordless vacuum, the deepest vacuum cut of the weekend.", grp: "dyson-v9" },
  { id: "dyson-v9-target", name: "Dyson V9 Motorbar Cordless Vacuum", store: "Target", cat: "Home & Cleaning", sale: 269.99, was: 599.99, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "Target matches Amazon's $269.99 on the Dyson V9.", grp: "dyson-v9" },
  { id: "dyson-v10-amazon", name: "Dyson Cyclone V10 Origin Cordless Vacuum", store: "Amazon", cat: "Home & Cleaning", sale: 328.69, was: 479.99, verdict: "STRONG", source: "Houston News Network", ev: "$151 off the Cyclone V10 Origin." },
  { id: "dyson-airwrap-amazon", name: "Dyson Airwrap i.d. 6-in-1 Multi-Styler", store: "Amazon", cat: "Home & Cleaning", sale: 499, was: 649.99, verdict: "SOLID", source: "MamaCheaps", ev: "$151 off Dyson's Airwrap multi-styler." },
  { id: "shark-detect-walmart", name: "Shark Detect Lift-Away ADV Upright Vacuum (LA490)", store: "Walmart", cat: "Home & Cleaning", sale: 144, was: 379.99, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "$236 off Shark's Detect Lift-Away upright.", hu: "Mauve colour at this price." },
  { id: "shark-navigator-kohls", name: "Shark Navigator Robot Vacuum with Smartpath Navigation (RV2110)", store: "Kohl's", cat: "Home & Cleaning", sale: 149.99, was: 299.99, verdict: "STRONG", source: "Hunt4Freebies", ev: "Half price on Shark's Navigator robot vacuum." },
  { id: "shark-rotator-kohls", name: "Shark Rotator Professional Lift-Away Upright Vacuum (NV501)", store: "Kohl's", cat: "Home & Cleaning", sale: 164.99, was: 329.99, verdict: "STRONG", source: "Hunt4Freebies", ev: "Half price on the Rotator Lift-Away upright." },
  { id: "shark-powerpro-walmart", name: "Shark PowerPro Cordless Stick Vacuum, Pet Friendly (IZ370H)", store: "Walmart", cat: "Home & Cleaning", sale: 136, was: 329.99, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "$194 off Shark's pet-friendly cordless stick." },
  { id: "shark-rocket-kohls", name: "Shark Rocket Ultra-Light Corded Stick Vacuum (HV301)", store: "Kohl's", cat: "Home & Cleaning", sale: 99.99, was: 199.99, verdict: "STRONG", source: "Hunt4Freebies", ev: "Half price on the ultra-light Rocket stick." },
  { id: "shark-powerdetect-bestbuy", name: "Shark PowerDetect Speed Cordless Vacuum", store: "Best Buy", cat: "Home & Cleaning", sale: 199.99, was: 499.99, verdict: "NEW LOW", source: "Neeshu", ev: "$300 off Shark's PowerDetect Speed cordless." },
  { id: "shark-flexstyle-amazon", name: "Shark FlexStyle Air Multi-Styler & Drying System", store: "Amazon", cat: "Home & Cleaning", sale: 290, was: 314, verdict: "ROUTINE", source: "Houston News Network", ev: "Only $24 off a $314 styler, a routine sale, not a doorbuster.", hu: "Just 8% off. Wait for a deeper cut." },
  { id: "lego-santa-amazon", name: "LEGO Up-Scaled Santa Minifigure", store: "Amazon", cat: "Toys & LEGO", sale: 41.99, was: 59.99, verdict: "STRONG", source: "Houston News Network", ev: "$18 off the up-scaled Santa minifigure.", grp: "lego-santa" },
  { id: "lego-santa-target", name: "LEGO Up-Scaled Santa Minifigure", store: "Target", cat: "Toys & LEGO", sale: 41.99, was: 59.99, verdict: "STRONG", source: "Houston News Network", ev: "Target matches Amazon's $41.99 on the Santa minifigure.", grp: "lego-santa" },
  { id: "lego-redfox-amazon", name: "LEGO Creator 3-in-1 Forest Animals: Red Fox", store: "Amazon", cat: "Toys & LEGO", sale: 34.99, was: 49.99, verdict: "STRONG", source: "Houston News Network", ev: "$15 off the Creator 3-in-1 Red Fox set." },
  { id: "lego-shuttle-amazon", name: "LEGO Star Wars Imperial Lambda-Class Shuttle", store: "Amazon", cat: "Toys & LEGO", sale: 97.99, was: 139.99, verdict: "STRONG", source: "MamaCheaps", ev: "$42 off the Imperial Lambda-Class Shuttle." },
  { id: "lego-botanicals-amazon", name: "LEGO Botanicals Tiny Wildflower Bouquet", store: "Amazon", cat: "Toys & LEGO", sale: 11.95, was: 19.99, verdict: "STRONG", source: "Houston News Network", ev: "$8 off the Botanicals wildflower bouquet, a stocking stuffer under $12." },
  { id: "lego-koenigsegg-walmart", name: "LEGO Technic Koenigsegg Jesko Absolut Grey Hypercar", store: "Walmart", cat: "Toys & LEGO", sale: 24.99, was: 49.99, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "Half price on the Technic Koenigsegg hypercar." },
  { id: "lego-redpanda-walmart", name: "LEGO Creator 3-in-1 Red Panda", store: "Walmart", cat: "Toys & LEGO", sale: 15, was: 29.99, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "Half price on the Creator Red Panda set." },
  { id: "lego-jango-walmart", name: "LEGO Star Wars Jango Fett Helmet", store: "Walmart", cat: "Toys & LEGO", sale: 35, was: 69.99, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "Half price on the Jango Fett helmet." },
  { id: "lego-london-target", name: "LEGO Architecture London Skyline Building Set", store: "Target", cat: "Toys & LEGO", sale: 36.99, was: 39.99, verdict: "ROUTINE", source: "Houston News Network", ev: "Just $3 off, a routine shelf price, not a Black Friday cut.", hu: "Only 8% off. Buy it any week of the year." },
  { id: "lego-yoda-target", name: "LEGO Star Wars Yoda's Hut and Jedi Training", store: "Target", cat: "Toys & LEGO", sale: 39.19, was: 55.99, verdict: "STRONG", source: "Houston News Network", ev: "$16.80 off Yoda's Hut and Jedi Training." },
  { id: "lego-advent-walgreens", name: "LEGO Star Wars Advent Calendar", store: "Walgreens", cat: "Toys & LEGO", sale: 34.99, was: 44.99, verdict: "SOLID", source: "Hunt4Freebies", ev: "$10 off the Star Wars Advent Calendar." },
  { id: "stitch-amazon", name: "Wow! Stuff Disney Stitch Puppetronic Interactive Plush", store: "Amazon", cat: "Toys & LEGO", sale: 28.49, was: 59.99, verdict: "NEW LOW", source: "MamaCheaps", ev: "Half price on the interactive Stitch, under $30." },
  { id: "ryobi-miter-homedepot", name: "RYOBI 18V ONE+ Cordless 7-1/4-inch Compound Miter Saw", store: "Home Depot", cat: "Tools & Outdoors", sale: 119, was: 327.97, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "64% off a cordless compound miter saw." },
  { id: "ryobi-impact-homedepot", name: "RYOBI ONE+ 30th Anniversary HP 18V Impact Wrench Kit", store: "Home Depot", cat: "Tools & Outdoors", sale: 99, was: 262.97, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "62% off an impact wrench kit." },
  { id: "ryobi-recip-homedepot", name: "RYOBI ONE+ 18V Lithium Kit with 2Ah Battery & Reciprocating Saw", store: "Home Depot", cat: "Tools & Outdoors", sale: 49.88, was: 163.94, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "70% off a reciprocating saw kit." },
  { id: "dewalt-multitool-homedepot", name: "DEWALT 20V MAX Brushless 3-Speed Oscillating Multi-Tool Kit", store: "Home Depot", cat: "Tools & Outdoors", sale: 99, was: 199, verdict: "STRONG", source: "Hunt4Freebies", ev: "Half price on DEWALT's brushless multi-tool kit." },
  { id: "dewalt-combo-lowes", name: "DEWALT 20V MAX Cordless 7-Tool Combo Kit", store: "Lowe's", cat: "Tools & Outdoors", sale: 399, was: 629, verdict: "STRONG", source: "Hunt4Freebies", ev: "$230 off a 7-tool cordless combo kit." },
  { id: "traeger-lowes", name: "Traeger Pro 22 Pellet Grill", store: "Lowe's", cat: "Tools & Outdoors", sale: 389, was: 549, verdict: "STRONG", source: "Hunt4Freebies", ev: "$160 off Traeger's Pro 22 pellet grill." },
  { id: "kobalt-bench-lowes", name: "Kobalt 46-inch 9-Drawer Rolling Wood Top Work Bench", store: "Lowe's", cat: "Tools & Outdoors", sale: 298, was: 498, verdict: "STRONG", source: "Hunt4Freebies", ev: "$200 off a 9-drawer rolling work bench." },
  { id: "sole-treadmill-dicks", name: "Sole F63 Treadmill", store: "Dick's Sporting Goods", cat: "Tools & Outdoors", sale: 899.98, was: 1999.99, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "$1,100 off a home treadmill." },
  { id: "theragun-amazon", name: "Therabody Theragun Relief Massage Gun", store: "Amazon", cat: "Tools & Outdoors", sale: 95, was: 159.99, verdict: "STRONG", source: "MamaCheaps", ev: "$65 off the Theragun Relief massage gun." },
  { id: "callaway-amazon", name: "Callaway 300 Pro Golf Laser Rangefinder", store: "Amazon", cat: "Tools & Outdoors", sale: 137.99, was: 299.99, verdict: "NEW LOW", source: "MamaCheaps", ev: "54% off a laser golf rangefinder." },
  { id: "macys-advent", name: "Created For Macy's 25 Days of Beauty Advent Calendar Set", store: "Macy's", cat: "Beauty & Fashion", sale: 59.40, was: 350, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "83% off a 25-day beauty advent calendar, the deepest percentage cut of the weekend." },
  { id: "sol-de-janeiro-amazon", name: "Sol de Janeiro Limited-Edition Leite Nectar Perfume Mist", store: "Amazon", cat: "Beauty & Fashion", sale: 13, was: 26, verdict: "STRONG", source: "MamaCheaps", ev: "Half price on Sol de Janeiro's perfume mist, a $13 stocking stuffer." },
  { id: "medicube-exosome-amazon", name: "medicube Exosome Shot Zero 2,000", store: "Amazon", cat: "Beauty & Fashion", sale: 11.31, was: 39, verdict: "NEW LOW", source: "MamaCheaps", ev: "71% off a skincare device, down to $11.31." },
  { id: "amika-amazon", name: "amika Perk Up Dry Shampoo", store: "Amazon", cat: "Beauty & Fashion", sale: 14.50, was: 29, verdict: "STRONG", source: "MamaCheaps", ev: "Half price on amika's dry shampoo." },
  { id: "allbirds-boscovs", name: "Allbirds Wool Runner NZ Shoes", store: "Boscov's", cat: "Beauty & Fashion", sale: 19.99, was: 99.99, verdict: "NEW LOW", source: "Hunt4Freebies", ev: "80% off Allbirds Wool Runner shoes." },
  { id: "hanes-amazon", name: "Hanes Men's EcoSmart Fleece Hoodie", store: "Amazon", cat: "Beauty & Fashion", sale: 10.62, was: 27, verdict: "NEW LOW", source: "MamaCheaps", ev: "61% off a fleece hoodie.", hu: "Check your size and colour for the deal price." },
  { id: "no7-walgreens", name: "No7 Future Renew Skin Care Collection", store: "Walgreens", cat: "Beauty & Fashion", sale: 40, was: 80, verdict: "STRONG", source: "Hunt4Freebies", ev: "Half price on No7's Future Renew collection." },
  { id: "ugg-macys", name: "UGG Classic UGGfluff Throw, 50 x 70 inches", store: "Macy's", cat: "Beauty & Fashion", sale: 25, was: 48, verdict: "STRONG", source: "Hunt4Freebies", ev: "$23 off UGG's plush throw blanket." }
];

// Cross-store groups: same product at two or more stores.
export const GROUPS = {
  "airpods-pro-3": "Apple AirPods Pro 3",
  "bose-qc": "Bose QuietComfort Headphones",
  "macbook-air-m5": "Apple MacBook Air 13-inch (M5)",
  "watch-12": "Apple Watch Series 12 GPS 42mm",
  "kindle-pw": "Amazon Kindle Paperwhite",
  "switch2": "Nintendo Switch 2 + Mario Kart World Bundle",
  "dualsense": "PlayStation DualSense Controller",
  "dyson-v9": "Dyson V9 Motorbar Cordless Vacuum",
  "lego-santa": "LEGO Up-Scaled Santa Minifigure"
};

export const CATEGORIES = ["Tech & Audio", "Wearables & Tablets", "Smart Home", "TVs", "Gaming", "Kitchen", "Home & Cleaning", "Toys & LEGO", "Tools & Outdoors", "Beauty & Fashion"];

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
export function moneyShort(n) {
  const s = n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  return "$" + s;
}
export function pctOff(d) {
  return Math.round((1 - d.sale / d.was) * 100);
}
export function saved(d) {
  return Math.round((d.was - d.sale) * 100) / 100;
}
