let produse = [
  { id: 1, name: "LEGO Technic Bugatti Bolide", categoria: "building", pret: 149.99, pretV: 179.99, rating: 4.9, recenzii: 312, varsta: "10-16", imagine: "https://crafti.md/images/x/00-L1133015_02/00-L1133015_02_large.jpg?v=1672733543", descriere: "905 pieces — a precise replica of the Bugatti Bolide hypercar. Working V16 engine with moving pistons, functional steering and aerodynamic bodywork. Ages 10+." },
  { id: 2, name: "Jellycat Bashful Bunny Medium", categoria: "plush", pret: 26.00, pretV: null, rating: 4.9, recenzii: 2840, varsta: "0-8", imagine: "https://www.trotters.co.uk/cdn/shop/products/jellycat-toy-jellycat-medium-bashful-bunny-in-beige-29094535692349.jpg?v=1655135261&width=1100", descriere: "Jellycat's iconic Bashful Bunny. Silky-soft fur, floppy ears and a delicate expression. Machine washable with hypoallergenic filling." },
  { id: 3, name: "Faber-Castell Creative Studio Set", categoria: "art", pret: 34.99, pretV: 44.99, rating: 4.8, recenzii: 934, varsta: "6-14", imagine: "https://vpiera.com/150973-large_default/faber-castell-set-graphite-creative-studio.jpg", descriere: "Professional 90-piece art set: watercolour pencils, graphite sticks, pastels, blending stumps and a drawing pad. Made in Germany." },
  { id: 4, name: "Catan Junior", categoria: "games", pret: 35.00, pretV: null, rating: 4.7, recenzii: 1560, varsta: "5-9", imagine: "https://s13emagst.akamaized.net/products/1838/1837707/images/res_1a75f13681f26f0c6f3c98358ade8076.jpg", descriere: "The Catan universe reimagined for little ones. Build pirate ships, trade resources and explore Catan Island. 2–4 players, 30 min." },
  { id: 5, name: "Hot Wheels Ultimate Garage", categoria: "vehicles", pret: 89.99, pretV: 109.99, rating: 4.7, recenzii: 2100, varsta: "4-12", imagine: "https://target.scene7.com/is/image/Target/GUEST_f8f9adea-632c-45d7-beef-6dbafac60e15", descriere: "Multi-storey garage with working elevator, drag strip, loop and parking for 140 cars. Compatible with all Hot Wheels vehicles." },
  { id: 6, name: "National Geographic Mega Science Kit", categoria: "educational", pret: 49.99, pretV: null, rating: 4.8, recenzii: 756, varsta: "8-14", imagine: "https://thinkbluemarble.com/wp-content/uploads/2022/10/x1.jpg", descriere: "75 STEM experiments across geology, chemistry, biology and physics. Includes crystals, volcano, magnets and a full-colour activity guide. National Geographic." },
  { id: 7, name: "Crayola Ultimate Art Collection", categoria: "art", pret: 19.99, pretV: null, rating: 4.8, recenzii: 4200, varsta: "3-12", imagine: "https://m.media-amazon.com/images/I/91HCFah1s9L.jpg", descriere: "140-piece Crayola set: crayons, markers, coloured pencils and paper. AP non-toxic certified. Perfect for everyday use and school." },
  { id: 8, name: "LEGO DUPLO Classic Brick Box", categoria: "building", pret: 34.99, pretV: null, rating: 4.9, recenzii: 1870, varsta: "1-5", imagine: "https://timbuktoys.com/cdn/shop/products/lego10914.jpg?v=1653586557", descriere: "65 large DUPLO bricks in six vibrant colours. BPA-free, CE certified, includes washable storage box. First steps in building." },
  { id: 9, name: "Tung Tung Savun", categoria: "plush", pret: 67.67, pretV: 999.99, rating: 0, recenzii: 1380, varsta: "0-99", imagine: "img/tungTungSavun.png", descriere: "The internet's most iconic mîș, now in soft plush form. Wooden body, oversized head, bare feet and a baseball bat accessory included. 15+ pieces. Tung. Tung. Tung." },
  { id: 10, name: "Thames & Kosmos Electricity Lab", categoria: "educational", pret: 59.99, pretV: 74.99, rating: 4.8, recenzii: 612, varsta: "8-14", imagine: "https://thecleverowl.com.au/495-large_default/thames-kosmos-electricity-master-lab.jpg", descriere: "Build 40+ real electric circuits. Authentic components: LEDs, motors, resistors and switches. 128-page experiment manual included." },
  { id: 11, name: "Remo Kids Drum", categoria: "music", pret: 54.99, pretV: null, rating: 4.6, recenzii: 489, varsta: "3-8", imagine: "https://media.musicarts.com/is/image/MMGS7/442469000000000-00-2000x2000.jpg", descriere: "Professional children's drum by Remo, the world leader in drumheads. Real Fiberskyn head, non-toxic paint, adjustable stand." },
  { id: 12, name: "National Geographic Bug Catcher Kit", categoria: "outdoor", pret: 32.99, pretV: null, rating: 4.7, recenzii: 891, varsta: "4-10", imagine: "https://i.ebayimg.com/images/g/XMMAAOSwkrFlbm4B/s-l1200.jpg", descriere: "Complete explorer kit: bug trap, magnifying glass, tweezers, specimen jars and a full-colour insect identification guide. National Geographic." },
  { id: 13, name: "Brio World Deluxe Railway Set", categoria: "building", pret: 109.99, pretV: 139.99, rating: 4.9, recenzii: 1240, varsta: "3-8", imagine: "https://m.media-amazon.com/images/I/619PMZ75vnL._AC_UF894,1000_QL80_.jpg", descriere: "106-piece premium wooden railway set. Battery-powered locomotive, magnetic wagons, tunnels, bridge and flexible tracks. FSC beech wood." },
  { id: 14, name: "Jellycat Smudge Puppy", categoria: "plush", pret: 22.00, pretV: null, rating: 4.8, recenzii: 1670, varsta: "0-6", imagine: "https://cdn11.bigcommerce.com/s-e66ltxu1n1/images/stencil/1000w/products/1285/20482/SMG2P_1__55545.1727978107.jpg?c=1", descriere: "Jellycat's soft Smudge Puppy. Ultra-soft fur with floppy ears and an embroidered nose. EN71 tested, machine washable." },
  { id: 15, name: "Winsor & Newton Watercolour Set", categoria: "art", pret: 44.99, pretV: null, rating: 4.7, recenzii: 567, varsta: "7-16", imagine: "https://m.media-amazon.com/images/I/71-1LAWLicL._AC_UF894,1000_QL80_.jpg", descriere: "Professional Cotman 24-colour set in half-pan format. Includes a sable-mix brush and mixing palette. Recommended by art teachers worldwide." },
  { id: 16, name: "Ticket to Ride: First Journey", categoria: "games", pret: 29.99, pretV: null, rating: 4.7, recenzii: 980, varsta: "6-10", imagine: "https://i5.walmartimages.com/asr/3927c7ca-c767-446d-9d37-b4fa825c6598.e06fb88bc8956aa1c80c0da8afd86262.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF", descriere: "Ticket to Ride adapted for children. Collect train cards and connect cities across Europe. 2–4 players. Multiple award winner." },
  { id: 17, name: "Matchbox 9-Car Gift Pack", categoria: "vehicles", pret: 18.99, pretV: 24.99, rating: 4.5, recenzii: 1430, varsta: "3-10", imagine: "https://i5.walmartimages.com/seo/Matchbox-Gift-Set-of-9-Themed-Cars-or-Trucks-in-1-64-Scale-Styles-May-Vary_75d98347-9c65-46c3-80d3-4f0ea5cf57da.54b40fc04b8887530c260bd4f6e6c6e5.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF", descriere: "9 die-cast 1:64 Matchbox vehicles: fire trucks, sports cars, SUVs and construction vehicles. Authentic details, working wheels." },
  { id: 18, name: "Botley 2.0 Coding Robot", categoria: "educational", pret: 89.99, pretV: null, rating: 4.8, recenzii: 734, varsta: "5-12", imagine: "https://eu.robotshop.com/cdn/shop/files/botley-the-coding-robot-20_grande.webp?v=1720505662", descriere: "Award-winning screen-free coding robot. 120+ activity cards, obstacles and maze. Teaches sequencing, loops and conditionals. No phone or tablet needed." },
  { id: 19, name: "KidKraft Uptown Espresso Kitchen", categoria: "role-play", pret: 199.99, pretV: 249.99, rating: 4.9, recenzii: 2100, varsta: "3-8", imagine: "https://m.media-amazon.com/images/I/71xmdeXywUL.jpg", descriere: "Solid wood play kitchen with realistic burners, rotating knobs, fridge and sink. Includes 30 food accessories. ASTM certified." },
  { id: 20, name: "Quiksilver Kids Surf Tent", categoria: "outdoor", pret: 44.99, pretV: null, rating: 4.6, recenzii: 423, varsta: "3-10", imagine: "https://m.media-amazon.com/images/I/511ElpBr5iL.jpg", descriere: "UV50+ beach tent with 2-second setup. Ventilated mesh windows, sand pockets for stability. Carry bag included." },
  { id: 21, name: "Steiff Classic Teddy Bear 28cm", categoria: "plush", pret: 64.99, pretV: null, rating: 4.9, recenzii: 890, varsta: "0-99", imagine: "https://www.steiff.com/img/600/600/resize/catalog/product/c/l/classic-teddybaer-000386.jpg", descriere: "Handcrafted Steiff teddy bear from Germany, made since 1902. Premium mohair, jointed limbs, the iconic button in ear — a mark of quality and tradition." },
  { id: 22, name: "Magna-Tiles Clear Colors 100-Piece", categoria: "building", pret: 109.99, pretV: null, rating: 4.9, recenzii: 4100, varsta: "3-12", imagine: "https://m.media-amazon.com/images/I/71bRwQFK1vL.jpg", descriere: "The original magnetic tile. 100 coloured transparent tiles in 6 shapes. Open-ended play that builds STEM skills, creativity and spatial reasoning." },
  { id: 23, name: "Yamaha JR2 3/4 Acoustic Guitar", categoria: "music", pret: 129.99, pretV: 159.99, rating: 4.8, recenzii: 1230, varsta: "6-12", imagine: "https://www.musicworks.co.nz/content/products/yamaha-jr2-nt-compact-34-size-acoustic-guitar-natural-1-jr2nt.jpg?canvas=1:1&width=2500", descriere: "Yamaha junior acoustic guitar. Spruce top, nato back and sides, rosewood fingerboard. Favoured by music teachers worldwide." },
  { id: 24, name: "National Geographic Dino Dig Kit", categoria: "educational", pret: 24.99, pretV: null, rating: 4.7, recenzii: 1560, varsta: "5-10", imagine: "https://archaeologymuseum.ca/wp-content/uploads/2023/05/NG-CRNGDINO2-21_4.jpg", descriere: "Real excavation experience: dig out 3 authentic dinosaur skeleton replicas cast in solid plaster. Includes tools, brush and fact guide." },
  { id: 25, name: "Little Tikes Bubble Machine", categoria: "outdoor", pret: 24.99, pretV: null, rating: 4.6, recenzii: 2340, varsta: "2-8", imagine: "https://i5.walmartimages.com/seo/Little-Tikes-FOAMO-3-in-1-Water-Table-with-Bubble-Foam-Machine-Ages-2-Years-Old_b7298f41-0359-4f2b-a471-f8682d15f775.94c47123cbaece3803627af47040b5ed.jpeg", descriere: "Produces 500+ bubbles per minute. Battery-powered, wand dips automatically, refillable reservoir. Bubble solution included. Kids never tire of it." },
  { id: 26, name: "Melissa & Doug Vet Role-Play Set", categoria: "role-play", pret: 34.99, pretV: null, rating: 4.8, recenzii: 1890, varsta: "3-8", imagine: "https://www.melissaanddoug.com/cdn/shop/products/Examine-Treat-Pet-Vet-Play-Set-008520-1-Pieces-Out.jpg?v=1672772013&width=750", descriere: "18-piece vet kit in a cotton bag: stethoscope, otoscope, bandages, medical chart and 2 plush patients. Encourages empathy and role play." },
  { id: 27, name: "Dobble (Spot It!)", categoria: "games", pret: 16.99, pretV: null, rating: 4.8, recenzii: 5600, varsta: "4-99", imagine: "https://www.goodgames.com.au/cdn/shop/files/spotit.jpg?v=1714529542", descriere: "The world's fastest card game. 55 cards, 5 mini-games. No two cards are alike, yet every pair shares exactly one matching symbol." },
  { id: 28, name: "Faber-Castell Pottery Wheel", categoria: "art", pret: 54.99, pretV: 69.99, rating: 4.6, recenzii: 678, varsta: "8-14", imagine: "https://m.media-amazon.com/images/I/811Kerf2+ML.jpg", descriere: "Electric pottery wheel with speed pedal, 2 kg air-dry clay, sculpting tools and coloured glazes. A real ceramic studio experience at home." },
  { id: 29, name: "Le Toy Van Dollhouse Maison Bella", categoria: "role-play", pret: 189.99, pretV: null, rating: 4.9, recenzii: 780, varsta: "3-8", imagine: "https://media.s-bol.com/RRB53W6Y7VK/550x680.jpg", descriere: "Handcrafted FSC wood dollhouse. 3 floors, 4 rooms, working windows and doors. Furnished with 32 accessories. Made in Thailand." },
  { id: 30, name: "Micro Kickboard Kids Scooter", categoria: "outdoor", pret: 99.99, pretV: null, rating: 4.8, recenzii: 3200, varsta: "2-5", imagine: "https://microkickboard.com/cdn/shop/files/Final-PDP-Mini-Ice-Blue-1.png?crop=center&height=2200&v=1766504211&width=1480", descriere: "The best-selling kids' scooter. 3-wheel lean-to-steer design, adjustable T-bar, anodised aluminium deck, 121mm PU wheels. Swiss engineered." },
  { id: 31, name: "Celestron FirstScope Telescope", categoria: "educational", pret: 79.99, pretV: 99.99, rating: 4.7, recenzii: 890, varsta: "8-14", imagine: "https://www.celestron.com/cdn/shop/products/21024_FIRSTSCOPE_Telescope_1.jpg?v=1534171989", descriere: "76mm tabletop Dobsonian reflector. Observe lunar craters, Jupiter's bands and star clusters. Includes two eyepieces, Starry Night software and lunar map." },
  { id: 32, name: "Hot Wheels 20-Car Gift Pack", categoria: "vehicles", pret: 32.99, pretV: null, rating: 4.8, recenzii: 2890, varsta: "3-10", imagine: "https://images.kaplanco.com/catalog/jumbo/141256_r_25.jpg", descriere: "20 exclusive 1:64 die-cast Hot Wheels cars. Decos and colour variants unavailable in single packs. Real Riders on select models." },
  { id: 33, name: "GraviTrax Starter Set", categoria: "building", pret: 49.99, pretV: 64.99, rating: 4.9, recenzii: 1780, varsta: "8-99", imagine: "https://media.elefant.ro/mnresize/1000/-/is/product-images/jucarii/50564f94/18a7/47b1/a4d6/c82d55f28f46/50564f94-18a7-47b1-a4d6-c82d55f28f46_1.jpg?V=10", descriere: "Ravensburger's award-winning marble run system. 120 pieces, physics tiles, funnel, trampoline and 3D grid. Expandable with 50+ add-on sets." },
  { id: 34, name: "LEGO DUPLO Number Train", categoria: "building", pret: 24.99, pretV: null, rating: 4.9, recenzii: 2100, varsta: "1-5", imagine: "https://i5.walmartimages.com/seo/LEGO-DUPLO-My-First-Number-Train-10847-Learning-and-Counting-Train-Set-Building-Kit-and-Educational-Toy-for-1-1-2-3-Year-Olds-23-pieces_69f5f48f-4088-4b18-a16f-dd8bdbecc49f.d5e1e38e66a21da40889745cd99ee062.jpeg", descriere: "Push-along train with 10 DUPLO wagons numbered 1–10. Teaches numbers, counting and early maths through play. Safe for toddlers." },
  { id: 35, name: "Snap Circuits Pro SC-500", categoria: "building", pret: 79.99, pretV: 99.99, rating: 4.8, recenzii: 1230, varsta: "8-15", imagine: "https://www.gigaparts.com/media/catalog/product/cache/002dc70ccef261c78c46589b619436fc/s/c/sc-500_product2_md-1_dazlihkn6pw9ej8e.webp", descriere: "Build 500+ electronics projects. Real components snap onto a colour-coded grid. No soldering. Teaches circuits, sensors and logic." },
  { id: 36, name: "Jellycat Dingaling Elephant", categoria: "plush", pret: 28.00, pretV: null, rating: 4.8, recenzii: 1340, varsta: "0-5", imagine: "https://www.davidjones.com/productimages/magnify/1/2874293_23844771_21539806.jpg", descriere: "Soft grey elephant with floppy ears and a gentle bell. Super-luxurious Jellycat material, EN71 tested, machine washable." },
  { id: 37, name: "Barbie Dreamtopia Rainbow Cove", categoria: "plush", pret: 34.99, pretV: 44.99, rating: 4.7, recenzii: 1670, varsta: "3-10", imagine: "https://media.johnlewiscontent.com/i/JohnLewis/236196389alt1?fmt=auto&$background-off-white$", descriere: "Mermaid Barbie with an iridescent tail and LED jewel. Includes comb, crown and coral accessories. Colour-change activation in water at bath time." },
  { id: 38, name: "GUND Pusheen Grey Cat Plush", categoria: "plush", pret: 19.99, pretV: null, rating: 4.7, recenzii: 3400, varsta: "0-99", imagine: "https://prodimage.images-bn.com/pimages/0028399122318_p0_v1_s1200x630.jpg", descriere: "The iconic internet cat Pusheen, 24cm. Ultra-soft polyester plush, surface washable. ASTM tested. A collectible for all ages." },
  { id: 39, name: "Crayola Washable Finger Paints", categoria: "art", pret: 12.99, pretV: null, rating: 4.6, recenzii: 3200, varsta: "2-6", imagine: "https://m.media-amazon.com/images/I/81wJg3kH33L.jpg", descriere: "10 washable finger paint colours in 150ml jars. Washes off skin and most fabrics. AP non-toxic certified. Sensory play for babies." },
  { id: 40, name: "LEGO Art Andy Warhol's Marilyn Monroe", categoria: "art", pret: 119.99, pretV: null, rating: 4.8, recenzii: 890, varsta: "18+", imagine: "https://lego.bricksmegastore.com/cdn/shop/products/web2_6528bc0f-3821-4f40-942c-31f2bfd13d44.jpg?v=1604446819", descriere: "LEGO art mosaic from 3341 pieces. Build four interchangeable colour variants. Includes exclusive podcast. A meditative creative experience for adults." },
  { id: 41, name: "Moleskine Art Watercolour Sketchbook", categoria: "art", pret: 24.99, pretV: null, rating: 4.7, recenzii: 1120, varsta: "8-99", imagine: "https://milligram.com/cdn/shop/products/M-ARTMM805.01.jpg?v=1754529402", descriere: "60 pages of cold-pressed 200gsm watercolour paper. Lay-flat binding, hardcover, bookmark. Used by professional illustrators worldwide." },
  { id: 42, name: "Pandemic", categoria: "games", pret: 44.99, pretV: null, rating: 4.8, recenzii: 8900, varsta: "8+", imagine: "https://platform.vox.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/19788611/pandemicboard.jpg?quality=90&strip=all&crop=0,2.3917995444191,100,95.216400911162", descriere: "The legendary cooperative board game. Save humanity from 4 deadly diseases. 2–4 players, 45 min. Winner of 5 international game awards." },
  { id: 43, name: "Scrabble Junior", categoria: "games", pret: 24.99, pretV: null, rating: 4.6, recenzii: 2340, varsta: "5-10", imagine: "https://cdn.images.fecom-media.com/E22332.jpg?width=1600", descriere: "Classic Scrabble reimagined for early readers. Two levels of play, illustrated board and letters. Builds vocabulary and spelling confidence." },
  { id: 44, name: "Jenga Classic", categoria: "games", pret: 19.99, pretV: 27.99, rating: 4.8, recenzii: 12400, varsta: "6+", imagine: "https://www.tcgpark.com/_next/image?url=https%3A%2F%2Fapi.tcgpark.com%2Fwp-content%2Fuploads%2F2022%2F10%2Fjenga-classic-2.jpg&w=3840&q=75", descriere: "The real Jenga. 54 precision-crafted hardwood blocks. Pull one block at a time and stack it on top — without toppling the tower. Timeless fun." },
  { id: 45, name: "Azul Strategy Game", categoria: "games", pret: 39.99, pretV: null, rating: 4.9, recenzii: 5600, varsta: "8+", imagine: "https://m.media-amazon.com/images/I/91A0nIsV57S._AC_UF894,1000_QL80_.jpg", descriere: "Spiel des Jahres 2018 winner. Choose magnificent azulejo tiles and decorate the walls of a royal palace. 2–4 players, 30–45 min. A modern classic." },
  { id: 46, name: "Osmo Genius Starter Kit", categoria: "educational", pret: 99.99, pretV: null, rating: 4.8, recenzii: 3400, varsta: "6-10", imagine: "https://m.media-amazon.com/images/I/817AP6hIosL.jpg", descriere: "5 award-winning iPad games using Osmo reflector technology. Tangram, maths, words, drawing and Newton. No screen-staring — real hands, real play." },
  { id: 47, name: "4D Human Anatomy Torso Model", categoria: "educational", pret: 44.99, pretV: 54.99, rating: 4.7, recenzii: 780, varsta: "8-14", imagine: "https://m.media-amazon.com/images/I/81xj1Q0scLL.jpg", descriere: "26 removable organs and parts in a transparent torso model. Glue-free assembly, includes AR app with 3D anatomical exploration. Loved by schools." },
  { id: 48, name: "Janod Buki Kite Kit", categoria: "outdoor", pret: 22.99, pretV: null, rating: 4.5, recenzii: 560, varsta: "6-12", imagine: "https://www.janod.com/12645-large_default/applepop-lion-kite.jpg", descriere: "Build your own delta kite with pre-cut material, fibreglass rods and 40m flying string. Customise with included paints. Flies brilliantly." },
  { id: 49, name: "Step2 Water Table Deluxe", categoria: "outdoor", pret: 59.99, pretV: 79.99, rating: 4.7, recenzii: 1450, varsta: "1-5", imagine: "https://m.media-amazon.com/images/I/71rVHKdRZbL._AC_UF894,1000_QL80_.jpg", descriere: "Two-level play station with slide, water wheel, frog fountain and 10 pieces. Easy drain plug. Made from 100% recycled plastic." },
  { id: 50, name: "Kidsboard Wooden Balance Board", categoria: "outdoor", pret: 69.99, pretV: null, rating: 4.8, recenzii: 1120, varsta: "3-10", imagine: "https://www.tptoys.com/cdn/shop/products/TP686_1.jpg?v=1740616120&width=1920", descriere: "15mm FSC-certified Baltic birch balance board. 200kg capacity, non-slip surface, natural wood oil finish. Recommended by therapists." },
  { id: 51, name: "Bruder MACK Granite Dump Truck", categoria: "vehicles", pret: 44.99, pretV: null, rating: 4.9, recenzii: 1670, varsta: "3-10", imagine: "https://m.media-amazon.com/images/I/71FiZ7LNGpL.jpg", descriere: "Highly detailed 1:16 MACK Granite Bruder dump truck. Working hydraulic tipper body, opening doors, realistic interior. Made in Germany." },
  { id: 52, name: "BRIO World Smart Train Set", categoria: "vehicles", pret: 89.99, pretV: 109.99, rating: 4.8, recenzii: 1230, varsta: "3-8", imagine: "https://www.adventuretoys.co.uk/images/product/33972deluxeset-large.jpg", descriere: "Bluetooth Smart locomotive with 8 speeds, 5 journey sounds and rechargeable battery. Works with 300+ BRIO add-on sets. FSC certified wood." },
  { id: 53, name: "DJI Tello Edu Drone", categoria: "vehicles", pret: 129.99, pretV: null, rating: 4.7, recenzii: 2100, varsta: "8-14", imagine: "https://m.media-amazon.com/images/I/61lcGOsryFL.jpg", descriere: "Powered by DJI flight technology. 13 min flight time, stabilised 720P camera, scratch-resistant guards. Programmable via Scratch or Python." },
  { id: 54, name: "Tonka Steel Classics Dump Truck", categoria: "vehicles", pret: 24.99, pretV: null, rating: 4.7, recenzii: 3400, varsta: "3-10", imagine: "https://m.media-amazon.com/images/I/71JZmhkjPdL._AC_UF894,1000_QL80_.jpg", descriere: "The legendary Tonka dump truck, made from real steel since 1947. Steel tilting body, realistic moving parts. Built to last for decades." },
  { id: 55, name: "Glockenspiel Metallophone 15-Bar", categoria: "music", pret: 34.99, pretV: null, rating: 4.7, recenzii: 780, varsta: "3-8", imagine: "https://www.adventuretoys.co.uk/images/product/33972deluxeset-large.jpg", descriere: "Tuned to A=442Hz, enamelled aluminium bars on a spruce resonance box. Two mallets included. Quality instrument recommended by Orff music educators." },
  { id: 56, name: "Casio CT-S300 61-Key Keyboard", categoria: "music", pret: 59.99, pretV: 79.99, rating: 4.7, recenzii: 3400, varsta: "6-14", imagine: "https://m.media-amazon.com/images/I/71hGbb96+oL.jpg", descriere: "61 full-size keys, 400 tones, 77 rhythms, USB-MIDI, 9 digital effects. Learning songs and key guide included. Recommended by music teachers." },
  { id: 57, name: "Remo Kids Tambourine 6-inch", categoria: "music", pret: 14.99, pretV: null, rating: 4.6, recenzii: 1230, varsta: "2-6", imagine: "https://m.media-amazon.com/images/I/91AUudumfiL.jpg", descriere: "Tambourine with a Remo Fiberskyn head. Shiny steel jingles, ergonomic plastic frame. The rhythm instrument used by Kindermusik programmes worldwide." },
  { id: 58, name: "Kala MK-S Soprano Ukulele", categoria: "music", pret: 54.99, pretV: null, rating: 4.8, recenzii: 5600, varsta: "5-14", imagine: "https://terrycartermusicstore.com/cdn/shop/files/Kala-Makala-Soprano-Ukulele-Pack7.webp?v=1778089518", descriere: "The world's best-selling beginner ukulele. Mahogany body, Aquila Nylgut strings, chrome tuners. Includes bag, tuner and chord chart." },
  { id: 59, name: "Alesis Nitro Mesh Kit Junior", categoria: "music", pret: 149.99, pretV: 199.99, rating: 4.7, recenzii: 2100, varsta: "8-16", imagine: "https://m.media-amazon.com/images/I/711x2SNFTpL.jpg", descriere: "8-piece electronic drum kit with mesh snare, 3 toms and 3 cymbals. 40 kits, 60 play-along tracks. Near-silent mesh heads, headphone output." },
  { id: 60, name: "Melissa & Doug Deluxe Vet Set", categoria: "role-play", pret: 49.99, pretV: null, rating: 4.8, recenzii: 2340, varsta: "3-8", imagine: "https://m.media-amazon.com/images/I/61BYDQ63NcL.jpg", descriere: "Deluxe 24-piece vet set in a wooden case. Stethoscope, otoscope, IV bag, oxygen mask, 4 plush patients. Endorsed by paediatric play therapists." },
  { id: 61, name: "Learning Resources Grocery Store", categoria: "role-play", pret: 64.99, pretV: 79.99, rating: 4.7, recenzii: 1340, varsta: "3-8", imagine: "https://m.media-amazon.com/images/I/61rxD6Kx6lL._AC_UF894,1000_QL80_DpWeblab_.jpg", descriere: "55-piece grocery store with beeping scanner, card reader, 26 food items and play money. Builds counting skills and social skills." },
  { id: 62, name: "Papo Dragon Knight Castle Set", categoria: "role-play", pret: 69.99, pretV: null, rating: 4.8, recenzii: 890, varsta: "4-10", imagine: "https://m.media-amazon.com/images/I/71LYZ6UUD5L._AC_UF894,1000_QL80_.jpg", descriere: "Castle set with 6 hand-painted Papo figurines, catapult, working drawbridge and dragon. Papo figures are renowned for museum-quality detail." },
  { id: 63, name: "Vilac Wooden Tea Party Set", categoria: "role-play", pret: 36.99, pretV: null, rating: 4.8, recenzii: 780, varsta: "2-6", imagine: "https://www.childrensalon.com/media/catalog/product/v/i/vilac-wooden-tea-set-28cm-507387-8b742471716982572e03d33a1a9c5ff1c5b01bc8.jpg", descriere: "20-piece tea set handcrafted in France. Teapot, 4 cups, saucers, sugar bowl, milk jug and play pastries. FSC wood, water-based paint." },
  { id: 64, name: "GAN 356 X Magnetic Speed Cube 3×3", categoria: "educational", pret: 39.99, pretV: null, rating: 4.9, recenzii: 4780, varsta: "8-99", imagine: "https://m.media-amazon.com/images/I/61rlpYW3XzL.jpg", descriere: "The record-breaking Rubik's Cube by GAN. 48 integrated magnets, GES+ spring system, honeycomb surface. Used by world champions. Solve in seconds." },
  { id: 65, name: "LEGO Creator Exotic Parrot 31136", categoria: "building", pret: 19.99, pretV: null, rating: 4.8, recenzii: 1340, varsta: "8-12", imagine: "https://www.artnhobby.ie/cdn/shop/files/31136_L45_15.jpg?v=1688631135&width=1214", descriere: "253 pieces — build a parrot, fish or monkey from the same set. The LEGO Creator 3-in-1 system offers three different models from one box." },
  { id: 66, name: "Jellycat Amuseable Cloud", categoria: "plush", pret: 28.00, pretV: null, rating: 4.9, recenzii: 2100, varsta: "0-99", imagine: "https://m.media-amazon.com/images/I/51CPa5DHloL.jpg", descriere: "Jellycat's iconic Amuseable Cloud — round, soft and utterly relaxing. Made from textured Corduroy fur, adorable little feet and a serene expression." },
  { id: 67, name: "Crayola Super Tips 100 Washable Markers", categoria: "art", pret: 14.99, pretV: null, rating: 4.8, recenzii: 8900, varsta: "3-12", imagine: "https://m.media-amazon.com/images/I/71XmSPSrouL.jpg", descriere: "100 washable Super Tips markers in distinct colours. Flexible tip draws fine or broad lines. Washes from skin and most fabrics. AP non-toxic." },
  { id: 68, name: "Exploding Kittens Original", categoria: "games", pret: 22.99, pretV: null, rating: 4.7, recenzii: 15600, varsta: "7+", imagine: "https://www.sportsdirect.com/images/products/89062199_l.jpg", descriere: "The most-funded card game ever on Kickstarter. 2–5 players, 15 minutes. Avoid the exploding kitten or you're out. Simple, hilarious, perfect for any age." },
  { id: 69, name: "Bruder MAN TGS Concrete Mixer", categoria: "vehicles", pret: 59.99, pretV: null, rating: 4.9, recenzii: 780, varsta: "3-10", imagine: "https://images.amain.com/cdn-cgi/image/f=auto,width=950/images/large/bta/bta03710_1.jpg", descriere: "1:16 Bruder MAN TGS concrete mixer with working rotating drum, extendable chute and realistic wheels. German ABS plastic. Authentic details at collector-model level." },
  { id: 70, name: "Hohner Kids Mini Harmonica", categoria: "music", pret: 9.99, pretV: null, rating: 4.6, recenzii: 2340, varsta: "3-8", imagine: "https://harmonicaland.com/5122-medium_default/hohner-little-lady-mini-harmonica.jpg", descriere: "Hohner children's harmonica with 4 holes and 8 notes. Coloured plastic body, stainless steel reeds. Hohner has been the world's #1 harmonica maker since 1857." },
  { id: 71, name: "NERF N-Strike Elite Disruptor", categoria: "outdoor", pret: 14.99, pretV: 19.99, rating: 4.6, recenzii: 12400, varsta: "8-14", imagine: "https://m.media-amazon.com/images/I/61dnrnOSvOL.jpg", descriere: "Nerf Elite blaster with rotating cylinder for 6 darts and slam-fire action. Includes 12 official Elite darts. 27m range. The iconic orange Nerf blaster." },
  { id: 72, name: "Playmobil Police Station 6919", categoria: "role-play", pret: 79.99, pretV: 99.99, rating: 4.7, recenzii: 1120, varsta: "4-10", imagine: "https://cdn.uno.md/storage/images/Product/42765/info/playmobil-6919-6.webp?v=1574073881", descriere: "Playmobil police station with jail cell, office, garage and 4 figures. Includes police car, motorbike and full accessories. Compatible with all City Action sets." }
]

let categorii = [
  { slug: "building", nume: "Building" },
  { slug: "plush", nume: "Plush & Dolls" },
  { slug: "art", nume: "Art & Craft" },
  { slug: "games", nume: "Board Games" },
  { slug: "educational", nume: "Educational" },
  { slug: "outdoor", nume: "Outdoor" },
  { slug: "vehicles", nume: "Vehicles" },
  { slug: "music", nume: "Music" },
  { slug: "role-play", nume: "Role Play" }
]

let getCos = () => {
  try { return JSON.parse(localStorage.getItem('cos') || '[]') }
  catch { return [] }
}

let salveazaCos = (cos) => {
  localStorage.setItem('cos', JSON.stringify(cos))
  actualizeazaNumar()
}

let getProdusId = (id) => produse.find(p => p.id === id) || null

let numPeCategorie = (slug) => produse.filter(p => p.categoria === slug).length

let totalCos = () => getCos().reduce((suma, item) => suma + item.pret * item.cantitate, 0)

let numarItemsCos = () => getCos().reduce((suma, item) => suma + item.cantitate, 0)

let adaugaInCos = (id, cantitate = 1) => {
  let cos = getCos()
  let gasit = cos.find(item => item.id === id)

  if (gasit) {
    gasit.cantitate += cantitate
  } else {
    let p = getProdusId(id)
    if (p) {
      cos.push({
        id: id,
        nume: p.name,
        pret: p.pret,
        imagine: p.imagine,
        cantitate: cantitate,
        categoria: p.categoria
      })
    }
  }

  salveazaCos(cos)
  arataMesaj('Added to cart', 'ok')
}

let eliminaDinCos = (id) => {
  salveazaCos(getCos().filter(item => item.id !== id))
}

let actualizeazaNumar = () => {
  let n = numarItemsCos()
  document.querySelectorAll('.numarCos').forEach(badge => {
    badge.textContent = n
    badge.style.display = n > 0 ? 'flex' : 'none'
  })
}

let arataMesaj = (text, tip) => {

  document.querySelector('.toast')?.remove()

  let toast = document.createElement('div')
  toast.className = 'toast'
  if (tip === 'ok') toast.classList.add('toastOk')
  if (tip === 'err') toast.classList.add('toastEroare')

  let iconaSvg = tip === 'ok'
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
    : tip === 'err'
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
      : ''

  toast.innerHTML = iconaSvg + '<span>' + text + '</span>'
  document.body.appendChild(toast)

  setTimeout(() => toast.classList.add('vizibil'), 10)
  setTimeout(() => {
    toast.classList.remove('vizibil')
    setTimeout(() => toast.remove(), 400)
  }, 2800)
}

let stele = (rating) => {
  let span = document.createElement('span')
  span.className = 'stele'
  span.innerHTML = [1, 2, 3, 4, 5].map(i =>
    '<span' + (rating < i - 0.25 ? ' class="e"' : '') + '>★</span>'
  ).join('')
  return span
}

let pretFormatat = (n) => '$' + n.toFixed(2)

let paramUrl = (nume) => new URLSearchParams(location.search).get(nume)

let sageataD = '<span class="btnSageata"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg></span>'
let sageataS = '<span class="btnSageata btnSageataStanga"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="11 18 5 12 11 6"/></svg></span>'

let cardProdus = (p) => {

  let desc = p.descriere.slice(0, 80) + '…'

  let card = document.createElement('div')
  card.className = 'cardProdus'

  let href = 'product.html?id=' + p.id

  let linkImg = document.createElement('a')
  linkImg.href = href
  linkImg.className = 'imgProdus'
  let img = document.createElement('img')
  img.src = p.imagine
  img.alt = p.name
  img.loading = 'lazy'
  linkImg.appendChild(img)

  let btnFav = document.createElement('button')
  btnFav.className = 'btnFav'
  btnFav.dataset.fav = p.id
  btnFav.setAttribute('aria-label', 'Favourite')
  btnFav.innerHTML = '<svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>'

  let info = document.createElement('div')
  info.className = 'infoProdus'

  let cat = document.createElement('span')
  cat.className = 'catProdus'
  cat.textContent = p.categoria + ' · ' + p.varsta

  let h3 = document.createElement('h3')
  h3.className = 'numeProdus'
  let linkNume = document.createElement('a')
  linkNume.href = href
  linkNume.textContent = p.name
  h3.appendChild(linkNume)

  let descEl = document.createElement('p')
  descEl.className = 'descProdus'
  descEl.textContent = desc

  let ratingDiv = document.createElement('div')
  ratingDiv.className = 'ratingProdus'
  let steleEl = stele(p.rating)
  let ratingText = document.createElement('span')
  ratingText.textContent = p.rating + ' (' + p.recenzii + ')'
  ratingDiv.appendChild(steleEl)
  ratingDiv.appendChild(ratingText)

  let footer = document.createElement('div')
  footer.className = 'footerProdus'

  let pretDiv = document.createElement('div')
  pretDiv.className = 'pretProdus'
  let pretCurent = document.createElement('span')
  pretCurent.className = 'pretC'
  pretCurent.textContent = pretFormatat(p.pret)
  pretDiv.appendChild(pretCurent)
  if (p.pretV) {
    let pretVechi = document.createElement('span')
    pretVechi.className = 'pretV'
    pretVechi.textContent = pretFormatat(p.pretV)
    pretDiv.appendChild(pretVechi)
  }

  let btnCos = document.createElement('button')
  btnCos.className = 'btnCos'
  btnCos.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>'
  btnCos.addEventListener('click', () => adaugaInCos(p.id))

  footer.appendChild(pretDiv)
  footer.appendChild(btnCos)

  info.appendChild(cat)
  info.appendChild(h3)
  info.appendChild(descEl)
  info.appendChild(ratingDiv)
  info.appendChild(footer)

  card.appendChild(linkImg)
  card.appendChild(btnFav)
  card.appendChild(info)

  return card
}

let initAntet = () => {
  let antet = document.querySelector('.antet')

  if (antet) {
    window.addEventListener('scroll', () => {
      antet.classList.toggle('derulat', window.scrollY > 40)
    }, { passive: true })
  }

  let toggle = document.querySelector('.navToggle')
  let meniu = document.querySelector('.navMeniu')
  if (toggle && meniu) {
    toggle.addEventListener('click', () => {
      let deschis = meniu.classList.toggle('navDeschis')
      toggle.setAttribute('aria-expanded', deschis ? 'true' : 'false')
      let cautareEl = document.querySelector('.navCautare')
      if (cautareEl && !cautareEl.classList.contains('navCautareMagazin')) {
        if (deschis) {
          meniu.prepend(cautareEl)
        } else {
          meniu.parentNode.insertBefore(cautareEl, meniu.nextSibling)
        }
      }
    })

    meniu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        meniu.classList.remove('navDeschis')
        toggle.setAttribute('aria-expanded', 'false')
        let cautareEl = document.querySelector('.navCautare')
        if (cautareEl && !cautareEl.classList.contains('navCautareMagazin')) {
          meniu.parentNode.insertBefore(cautareEl, meniu.nextSibling)
        }
      })
    })
  }

  let pagina = location.pathname.split('/').pop() || 'index.html'
  document.querySelectorAll('.navLink').forEach(link => {
    if (link.getAttribute('href') === pagina) link.classList.add('activ')
  })

  let inputCautare = document.getElementById('navSearch')
  if (inputCautare) {
    inputCautare.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        let q = inputCautare.value.trim()
        if (q) location.href = 'shop.html?search=' + encodeURIComponent(q)
      }
    })
  }

  let paginaBody = (document.body.dataset.pagina || '').toLowerCase()
  if (paginaBody === 'magazin' && window.innerWidth <= 814) {
    let cautareEl = document.querySelector('.navCautare')
    if (cautareEl) {
      cautareEl.classList.add('navCautareMagazin')
      let controls = document.querySelector('.shopControls')
      if (controls) controls.prepend(cautareEl)
    }
  }
}

let initFavorite = () => {
  let favorite = JSON.parse(localStorage.getItem('favorite') || '[]')

  document.querySelectorAll('[data-fav]').forEach(btn => {
    let id = parseInt(btn.dataset.fav)

    if (!btn._favInit) {
      btn._favInit = true

      if (favorite.includes(id)) btn.classList.add('activ')

      btn.addEventListener('click', (e) => {
        e.preventDefault()
        let lista = JSON.parse(localStorage.getItem('favorite') || '[]')
        let pozitie = lista.indexOf(id)

        if (pozitie >= 0) {

          lista.splice(pozitie, 1)
          btn.classList.remove('activ')
        } else {

          lista.push(id)
          btn.classList.add('activ')
          btn.classList.remove('animFav')
          void btn.offsetWidth
          btn.classList.add('animFav')
          btn.addEventListener('animationend', () => btn.classList.remove('animFav'), { once: true })
        }

        localStorage.setItem('favorite', JSON.stringify(lista))
      })
    }
  })
}

let initAbonare = () => {
  document.querySelectorAll('.footerAbonare').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      arataMesaj('Subscribed!', 'ok')
      form.reset()
    })
  })
}

let initPrincipal = () => {
  let gridFeat = document.getElementById('featuredGrid')
  if (gridFeat) {
    let idAlese = [1, 22, 18, 3, 29, 12, 5, 15]
    idAlese.forEach(id => {
      let p = getProdusId(id)
      if (p) gridFeat.appendChild(cardProdus(p))
    })
  }
  initFavorite()
}

let initMagazin = () => {

  let cat = paramUrl('category') || 'all'
  let sortare = 'default'
  let pretMax = 200
  let varsta = 'all'
  let cautare = (paramUrl('search') || '').toLowerCase().trim()

  let varstaParam = paramUrl('age')
  if (varstaParam && ['0-3', '4-7', '8-12', '13+'].includes(varstaParam)) {
    varsta = varstaParam
    let el = document.getElementById('ageFilter')
    if (el) el.value = varstaParam
  }

  let inputCautare = document.getElementById('navSearch')
  if (inputCautare && cautare) inputCautare.value = cautare

  let filtrate = () => {
    let lista = produse.filter(p => {

      if (cat !== 'all' && p.categoria !== cat) return false

      if (p.pret > pretMax) return false

      if (cautare) {
        let text = (p.name + ' ' + p.categoria + ' ' + p.descriere).toLowerCase()
        if (!text.includes(cautare)) return false
      }

      if (varsta !== 'all') {
        let parti = p.varsta.replace('+', '').split('-')
        let min = parseInt(parti[0])
        let max = parti[1] ? parseInt(parti[1]) : min + 20
        if (varsta === '0-3' && min > 3) return false
        if (varsta === '4-7' && (max < 4 || min > 7)) return false
        if (varsta === '8-12' && (max < 8 || min > 12)) return false
        if (varsta === '13+' && max < 13) return false
      }
      return true
    })

    if (sortare === 'price-asc') lista.sort((a, b) => a.pret - b.pret)
    if (sortare === 'price-desc') lista.sort((a, b) => b.pret - a.pret)
    if (sortare === 'rating') lista.sort((a, b) => b.rating - a.rating)
    if (sortare === 'popular') lista.sort((a, b) => b.recenzii - a.recenzii)
    if (sortare === 'name') lista.sort((a, b) => a.name.localeCompare(b.name))

    return lista
  }

  let redesenaCat = () => {
    let container = document.getElementById('catFilters')
    if (!container) return
    container.innerHTML = ''

    let toateCat = [{ slug: 'all', nume: 'All' }, ...categorii]
    toateCat.forEach(c => {
      let numar = c.slug === 'all' ? produse.length : numPeCategorie(c.slug)

      let btn = document.createElement('button')
      btn.className = 'filtruCat' + (c.slug === cat ? ' activ' : '')
      btn.dataset.cat = c.slug

      let numeSpan = document.createElement('span')
      numeSpan.textContent = c.nume

      let numarSmall = document.createElement('small')
      numarSmall.textContent = String(numar).padStart(2, '0')

      btn.appendChild(numeSpan)
      btn.appendChild(numarSmall)

      btn.addEventListener('click', () => {
        cat = c.slug
        redesenaCat()
        redesenaProduse()
      })

      container.appendChild(btn)
    })
  }

  let redesenaProduse = () => {
    let grid = document.getElementById('productsGrid')
    let numEl = document.getElementById('productCount')
    if (!grid) return

    let lista = filtrate()

    if (numEl) numEl.textContent = lista.length + (lista.length === 1 ? ' product' : ' products')

    grid.innerHTML = ''

    if (lista.length === 0) {
      let mesaj = document.createElement('div')
      mesaj.className = 'niciUnProdus'

      let p = document.createElement('p')
      p.textContent = 'No products match your filters.'

      let btnReset = document.createElement('button')
      btnReset.className = 'btn btnO'
      btnReset.textContent = 'Reset filters'
      btnReset.addEventListener('click', reseteaza)

      mesaj.appendChild(p)
      mesaj.appendChild(btnReset)
      grid.appendChild(mesaj)
      return
    }

    lista.forEach(p => grid.appendChild(cardProdus(p)))
    initFavorite()
  }

  let reseteaza = () => {
    cat = 'all'; sortare = 'default'; pretMax = 200; varsta = 'all'; cautare = ''
    let pr = document.getElementById('priceRange'); if (pr) pr.value = 200
    let pl = document.getElementById('priceLabel'); if (pl) pl.textContent = '$200'
    let af = document.getElementById('ageFilter'); if (af) af.value = 'all'
    let ss = document.getElementById('sortSelect'); if (ss) ss.value = 'default'
    let nc = document.getElementById('navSearch'); if (nc) nc.value = ''
    redesenaCat()
    redesenaProduse()
  }

  redesenaCat()
  redesenaProduse()

  document.getElementById('sortSelect')?.addEventListener('change', (e) => {
    sortare = e.target.value
    redesenaProduse()
  })

  document.getElementById('priceRange')?.addEventListener('input', function () {
    pretMax = parseInt(this.value)
    let pl = document.getElementById('priceLabel')
    if (pl) pl.textContent = '$' + pretMax
    redesenaProduse()
  })

  document.getElementById('ageFilter')?.addEventListener('change', (e) => {
    varsta = e.target.value
    redesenaProduse()
  })

  document.getElementById('resetAllBtn')?.addEventListener('click', reseteaza)

  let inputNav = document.getElementById('navSearch')
  if (inputNav) {
    inputNav.addEventListener('input', () => {
      cautare = inputNav.value.toLowerCase().trim()
      redesenaProduse()
    })
  }

  let btnFiltre = document.getElementById('filtreToggle')
  let sidebar = document.querySelector('.sidebar')
  if (btnFiltre && sidebar) {
    btnFiltre.addEventListener('click', () => {
      let vizibil = sidebar.classList.toggle('filtreVisible')
      btnFiltre.classList.toggle('activ', vizibil)
      btnFiltre.querySelector('svg').nextSibling.textContent = vizibil ? ' Hide filters' : ' Filters'
    })
  }
}

let initProdus = () => {
  let cantitate = 1
  let id = parseInt(paramUrl('id'))
  let p = id ? getProdusId(id) : produse[0]
  let detalii = document.getElementById('productDetail')

  if (!p) {
    if (detalii) {
      let mesaj = document.createElement('div')
      mesaj.className = 'incarcareProdus'
      let h2 = document.createElement('h2')
      h2.textContent = 'Product not found'
      let link = document.createElement('a')
      link.href = 'shop.html'
      link.className = 'btn btnP'
      link.textContent = 'Back to shop'
      mesaj.appendChild(h2)
      mesaj.appendChild(link)
      detalii.appendChild(mesaj)
    }
    return
  }

  document.title = p.name + ' — Joyhaus'
  let bc = document.getElementById('bcName')
  if (bc) bc.textContent = p.name

  let galerie = document.createElement('div')
  galerie.className = 'galerie'

  let imgPrincipal = document.createElement('div')
  imgPrincipal.className = 'imgPrincipal'
  let imgMare = document.createElement('img')
  imgMare.src = p.imagine
  imgMare.alt = p.name
  imgPrincipal.appendChild(imgMare)

  let miniaturiDiv = document.createElement('div')
  miniaturiDiv.className = 'trustBadges'
  miniaturiDiv.innerHTML = `
    <div class="trustBadge">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="20" height="20"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
      <span>Safety tested</span>
    </div>
    <div class="trustBadge">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="20" height="20"><path d="M2.5 2v6h6"/><path d="M2.5 8C4 4.5 7.5 2 12 2a10 10 0 1 1 0 20 10 10 0 0 1-9.5-7"/></svg>
      <span>Free returns</span>
    </div>
    <div class="trustBadge">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="20" height="20"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
      <span>Eco packaging</span>
    </div>
  `

  galerie.appendChild(imgPrincipal)
  galerie.appendChild(miniaturiDiv)

  let col = document.createElement('div')

  let ochi = document.createElement('div')
  ochi.className = 'detaliiOchi'
  ochi.textContent = p.categoria + ' · Ages ' + p.varsta

  let titlu = document.createElement('h1')
  titlu.className = 'detaliiTitlu'
  titlu.textContent = p.name

  let ratingDiv = document.createElement('div')
  ratingDiv.className = 'detaliiRating'
  ratingDiv.appendChild(stele(p.rating))
  let ratingText = document.createElement('span')
  ratingText.textContent = p.rating + ' · ' + p.recenzii + ' reviews'
  ratingDiv.appendChild(ratingText)

  let pretRand = document.createElement('div')
  pretRand.className = 'detaliiPretRand'
  let pretEl = document.createElement('span')
  pretEl.className = 'detaliiPret'
  pretEl.textContent = pretFormatat(p.pret)
  pretRand.appendChild(pretEl)

  if (p.pretV) {
    let pretVechi = document.createElement('span')
    pretVechi.className = 'detaliiPretV'
    pretVechi.textContent = pretFormatat(p.pretV)
    pretRand.appendChild(pretVechi)

    let economie = document.createElement('span')
    economie.className = 'economie'
    economie.textContent = 'SAVE ' + Math.round((1 - p.pret / p.pretV) * 100) + '%'
    pretRand.appendChild(economie)
  }

  let desc = document.createElement('p')
  desc.className = 'detaliiDesc'
  desc.textContent = p.descriere

  let cantRand = document.createElement('div')
  cantRand.className = 'cantitateRand'
  let cantEtich = document.createElement('span')
  cantEtich.className = 'cantitateEtich'
  cantEtich.textContent = 'Quantity'
  let cantCtrl = document.createElement('div')
  cantCtrl.className = 'cantitateCtrl'
  let btnMinus = document.createElement('button')
  btnMinus.className = 'cantitateBton'
  btnMinus.id = 'qtyMinus'
  btnMinus.textContent = '−'
  let inputCant = document.createElement('input')
  inputCant.className = 'cantitateVal'
  inputCant.type = 'number'
  inputCant.id = 'qtyVal'
  inputCant.value = 1
  inputCant.min = 1
  inputCant.max = 99
  inputCant.readOnly = true
  let btnPlus = document.createElement('button')
  btnPlus.className = 'cantitateBton'
  btnPlus.id = 'qtyPlus'
  btnPlus.textContent = '+'
  cantCtrl.appendChild(btnMinus)
  cantCtrl.appendChild(inputCant)
  cantCtrl.appendChild(btnPlus)
  cantRand.appendChild(cantEtich)
  cantRand.appendChild(cantCtrl)

  let actiuni = document.createElement('div')
  actiuni.className = 'detaliiActiuni'

  let btnAdauga = document.createElement('button')
  btnAdauga.className = 'btn btnP'
  btnAdauga.id = 'addCartBtn'
  btnAdauga.innerHTML = 'Add to cart <svg class="btnCosIcona" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>'

  let linkCos = document.createElement('a')
  linkCos.href = 'cart.html'
  linkCos.className = 'btn btnO'
  linkCos.textContent = 'View cart'

  actiuni.appendChild(btnAdauga)
  actiuni.appendChild(linkCos)

  let meta = document.createElement('div')
  meta.className = 'detaliiMeta'

  let randureMeta = [
    ['Category', p.categoria, 'metaVal metaCap'],
    ['Age range', p.varsta + ' yrs', 'metaVal'],
    ['Rating', p.rating + ' / 5.0', 'metaVal'],
    ['Availability', 'In stock · ships in 24h', 'metaVal metaDisp']
  ]
  randureMeta.forEach(([etich, val, cls]) => {
    let rand = document.createElement('div')
    rand.className = 'metaRand'
    let e = document.createElement('span')
    e.className = 'metaEtich'
    e.textContent = etich
    let v = document.createElement('span')
    v.className = cls
    v.textContent = val
    rand.appendChild(e)
    rand.appendChild(v)
    meta.appendChild(rand)
  })

  col.appendChild(ochi)
  col.appendChild(titlu)
  col.appendChild(ratingDiv)
  col.appendChild(pretRand)
  col.appendChild(desc)
  col.appendChild(cantRand)
  col.appendChild(actiuni)
  col.appendChild(meta)

  detalii.innerHTML = ''
  detalii.appendChild(galerie)
  detalii.appendChild(col)

  btnMinus.addEventListener('click', () => {
    if (cantitate > 1) { cantitate--; inputCant.value = cantitate }
  })
  btnPlus.addEventListener('click', () => {
    if (cantitate < 99) { cantitate++; inputCant.value = cantitate }
  })
  btnAdauga.addEventListener('click', () => adaugaInCos(p.id, cantitate))

  let asemanatoare = produse.filter(x => x.id !== p.id && x.categoria === p.categoria).slice(0, 4)
  if (asemanatoare.length < 4) {
    asemanatoare = [...asemanatoare, ...produse.filter(x => x.id !== p.id && x.categoria !== p.categoria)].slice(0, 4)
  }
  let gridAsem = document.getElementById('relatedGrid')
  if (gridAsem) {
    gridAsem.innerHTML = ''
    asemanatoare.forEach(rp => gridAsem.appendChild(cardProdus(rp)))
  }

  initFavorite()
}

let initCos = () => {
  let cupon = null
  let reducere = 0

  let redeseneaza = () => {
    let cos = getCos()
    let el = document.getElementById('cartContent')
    if (!el) return

    if (cos.length === 0) {
      el.innerHTML = ''

      let gol = document.createElement('div')
      gol.className = 'cosGol'

      let icona = document.createElement('div')
      icona.className = 'cosGolIcona'
      icona.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>'

      let titlu = document.createElement('h2')
      titlu.className = 'cosGolTitlu'
      titlu.textContent = 'Your cart is empty'

      let sub = document.createElement('p')
      sub.className = 'cosGolSub'
      sub.textContent = 'Time to find something joyful.'

      let linkShop = document.createElement('a')
      linkShop.href = 'shop.html'
      linkShop.className = 'btn btnP'
      linkShop.innerHTML = 'Start shopping ' + sageataD

      gol.appendChild(icona)
      gol.appendChild(titlu)
      gol.appendChild(sub)
      gol.appendChild(linkShop)
      el.appendChild(gol)
      return
    }

    let subtotal = totalCos()
    let livrare = subtotal >= 75 ? 0 : 5.99
    let discount = subtotal * reducere
    let total = subtotal - discount + livrare

    let layout = document.createElement('div')
    layout.className = 'layoutCos'

    let colStanga = document.createElement('div')

    let tabel = document.createElement('div')
    tabel.className = 'tabelCos'

    let antet = document.createElement('div')
    antet.className = 'antetCos'
      ;['Product', 'Price', 'Qty', 'Total', ''].forEach(text => {
        let span = document.createElement('span')
        span.textContent = text
        antet.appendChild(span)
      })
    tabel.appendChild(antet)

    cos.forEach(item => {
      let prod = getProdusId(item.id)

      let rand = document.createElement('div')
      rand.className = 'randCos'

      let colProdus = document.createElement('div')
      colProdus.className = 'cosProdus'
      let imgEl = document.createElement('img')
      imgEl.className = 'cosImg'
      imgEl.src = item.imagine
      imgEl.alt = item.nume
      let infoText = document.createElement('div')
      let numeEl = document.createElement('div')
      numeEl.className = 'cosNume'
      numeEl.textContent = item.nume
      let catEl = document.createElement('div')
      catEl.className = 'cosCat'
      catEl.textContent = prod ? prod.categoria : ''
      infoText.appendChild(numeEl)
      infoText.appendChild(catEl)
      colProdus.appendChild(imgEl)
      colProdus.appendChild(infoText)

      let colPret = document.createElement('div')
      colPret.textContent = pretFormatat(item.pret)

      let colCant = document.createElement('div')
      colCant.className = 'cosCant'
      let btnMinus = document.createElement('button')
      btnMinus.className = 'btnCant'
      btnMinus.textContent = '−'
      btnMinus.addEventListener('click', () => cosQtyInternal(item.id, -1))
      let valCant = document.createElement('span')
      valCant.className = 'valCant'
      valCant.textContent = item.cantitate
      let btnPlus = document.createElement('button')
      btnPlus.className = 'btnCant'
      btnPlus.textContent = '+'
      btnPlus.addEventListener('click', () => cosQtyInternal(item.id, 1))
      colCant.appendChild(btnMinus)
      colCant.appendChild(valCant)
      colCant.appendChild(btnPlus)

      let colTotal = document.createElement('div')
      colTotal.className = 'cosTotal'
      colTotal.textContent = pretFormatat(item.pret * item.cantitate)

      let btnDel = document.createElement('button')
      btnDel.className = 'cosElimina'
      btnDel.setAttribute('aria-label', 'Remove')
      btnDel.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>'
      btnDel.addEventListener('click', () => {
        eliminaDinCos(item.id)
        redeseneaza()
      })

      rand.appendChild(colProdus)
      rand.appendChild(colPret)
      rand.appendChild(colCant)
      rand.appendChild(colTotal)
      rand.appendChild(btnDel)
      tabel.appendChild(rand)
    })

    let continua = document.createElement('div')
    continua.className = 'cosContinua'
    let linkShop = document.createElement('a')
    linkShop.href = 'shop.html'
    linkShop.className = 'btn btnO'
    linkShop.innerHTML = sageataS + ' Keep shopping'
    continua.appendChild(linkShop)

    colStanga.appendChild(tabel)
    colStanga.appendChild(continua)

    let rezumat = document.createElement('div')
    rezumat.className = 'rezumat'

    let titluRez = document.createElement('div')
    titluRez.className = 'rezumatTitlu'
    titluRez.textContent = 'Order summary'

    let randSubtotal = document.createElement('div')
    randSubtotal.className = 'rezumatRand'
    let lblSub = document.createElement('span'); lblSub.textContent = 'Subtotal'
    let valSub = document.createElement('span'); valSub.textContent = pretFormatat(subtotal)
    randSubtotal.appendChild(lblSub); randSubtotal.appendChild(valSub)

    let randLiv = document.createElement('div')
    randLiv.className = 'rezumatRand'
    let lblLiv = document.createElement('span'); lblLiv.textContent = 'Shipping'
    let valLiv = document.createElement('span')
    if (livrare === 0) {
      valLiv.className = 'textVerde'
      valLiv.textContent = 'Free'
    } else {
      valLiv.textContent = pretFormatat(livrare)
    }
    randLiv.appendChild(lblLiv); randLiv.appendChild(valLiv)

    let randCupon = null
    if (cupon) {
      randCupon = document.createElement('div')
      randCupon.className = 'rezumatRand rezumatVerde'
      let lblCup = document.createElement('span'); lblCup.textContent = 'Coupon · ' + cupon
      let valCup = document.createElement('span'); valCup.textContent = '−' + pretFormatat(discount)
      randCupon.appendChild(lblCup); randCupon.appendChild(valCup)
    }

    let randTotal = document.createElement('div')
    randTotal.className = 'rezumatRand rezumatTotal'
    let lblTot = document.createElement('span'); lblTot.textContent = 'Total'
    let valTot = document.createElement('span'); valTot.textContent = pretFormatat(total)
    randTotal.appendChild(lblTot); randTotal.appendChild(valTot)

    let formCupon = document.createElement('div')
    formCupon.className = 'formCupon'
    let inputCupon = document.createElement('input')
    inputCupon.type = 'text'
    inputCupon.id = 'couponInput'
    inputCupon.placeholder = 'Coupon code'
    let btnCupon = document.createElement('button')
    btnCupon.id = 'couponBtn'
    btnCupon.textContent = 'Apply'
    btnCupon.addEventListener('click', aplicaCupon)
    formCupon.appendChild(inputCupon)
    formCupon.appendChild(btnCupon)

    let hintCupon = document.createElement('p')
    hintCupon.className = 'hintCupon'
    hintCupon.textContent = '// Try SAVE10 or WELCOME20'

    let notaLiv = document.createElement('p')
    notaLiv.className = 'notaLivrare'
    if (livrare === 0) {
      notaLiv.className += ' textVerde'
      notaLiv.textContent = 'Free shipping unlocked ✓'
    } else {
      notaLiv.className += ' textMut'
      notaLiv.textContent = 'Add ' + pretFormatat(75 - subtotal) + ' more for free shipping ✨'
    }

    let btnCheckout = document.createElement('a')
    btnCheckout.href = 'checkout.html'
    btnCheckout.className = 'btn btnP btnPlin'
    btnCheckout.innerHTML = 'Checkout ' + sageataD

    rezumat.appendChild(titluRez)
    rezumat.appendChild(randSubtotal)
    rezumat.appendChild(randLiv)
    if (randCupon) rezumat.appendChild(randCupon)
    rezumat.appendChild(randTotal)
    rezumat.appendChild(formCupon)
    rezumat.appendChild(hintCupon)
    rezumat.appendChild(notaLiv)
    rezumat.appendChild(btnCheckout)

    layout.appendChild(colStanga)
    layout.appendChild(rezumat)
    el.innerHTML = ''
    el.appendChild(layout)
  }

  let aplicaCupon = () => {
    let cod = document.getElementById('couponInput')?.value.trim().toUpperCase()
    if (cod === 'SAVE10') { cupon = 'SAVE10'; reducere = 0.10; arataMesaj('10% off applied', 'ok') }
    else if (cod === 'WELCOME20') { cupon = 'WELCOME20'; reducere = 0.20; arataMesaj('20% off applied', 'ok') }
    else { arataMesaj('Invalid coupon code', 'err'); return }
    redeseneaza()
  }

  let cosQtyInternal = (id, delta) => {
    let cos = getCos()
    let item = cos.find(i => i.id === id)
    if (item) {
      item.cantitate += delta
      if (item.cantitate <= 0) cos.splice(cos.indexOf(item), 1)
    }
    salveazaCos(cos)
    redeseneaza()
  }

  redeseneaza()
}

let initComanda = () => {
  if (numarItemsCos() === 0) { location.href = 'cart.html'; return }

  let pas = 1
  let costuriLiv = { standard: 5.99, express: 14.99, overnight: 29.99, free: 0 }
  let livrare = totalCos() >= 75 ? 0 : 5.99

  if (livrare === 0) {
    let freeRadio = document.querySelector('input[name="shipping"][value="free"]')
    let standardRadio = document.querySelector('input[name="shipping"][value="standard"]')
    if (freeRadio) { freeRadio.checked = true; freeRadio.closest('.radioCard')?.classList.add('selectat') }
    if (standardRadio) { standardRadio.checked = false; standardRadio.closest('.radioCard')?.classList.remove('selectat') }
  }

  let redesenaSumar = () => {
    let cos = getCos()
    let subtotal = totalCos()

    let itemsEl = document.getElementById('orderItems')
    if (itemsEl) {
      itemsEl.innerHTML = ''
      cos.forEach(item => {
        let el = document.createElement('div')
        el.className = 'elementComanda'

        let img = document.createElement('img')
        img.className = 'elementImg'
        img.src = item.imagine
        img.alt = ''

        let info = document.createElement('div')
        info.className = 'elementNume'
        info.textContent = item.nume

        let cantSpan = document.createElement('span')
        cantSpan.className = 'elementCant'
        cantSpan.textContent = 'QTY · ' + item.cantitate
        info.appendChild(cantSpan)

        let pret = document.createElement('div')
        pret.className = 'elementPret'
        pret.textContent = pretFormatat(item.pret * item.cantitate)

        el.appendChild(img)
        el.appendChild(info)
        el.appendChild(pret)
        itemsEl.appendChild(el)
      })
    }

    let s = document.getElementById('ckSubtotal')
    let h = document.getElementById('ckShipping')
    let t = document.getElementById('ckTotal')
    if (s) s.textContent = pretFormatat(subtotal)
    if (h) h.textContent = livrare === 0 ? 'Free' : pretFormatat(livrare)
    if (t) t.textContent = pretFormatat(subtotal + livrare)
  }

  let mergiLa = (n) => {
    document.getElementById('step' + pas)?.classList.remove('activ')
    let ind = document.getElementById('step-ind-' + pas)
    if (ind) {
      ind.classList.remove('activ')
      if (pas < n) ind.classList.add('terminat')
    }
    pas = n
    document.getElementById('step' + n)?.classList.add('activ')
    let newInd = document.getElementById('step-ind-' + n)
    if (newInd) { newInd.classList.add('activ'); newInd.classList.remove('terminat') }
    if (n > 1) document.getElementById('line-' + (n - 1))?.classList.add('terminat')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  let campNecesar = (id, etich) => {
    let el = document.getElementById(id)
    if (!el || !el.value.trim()) {
      el?.classList.add('eroare')
      arataMesaj(etich + ' is required', 'err')
      return false
    }
    el.classList.remove('eroare')
    return true
  }

  document.querySelectorAll('input[name="shipping"]').forEach(radio => {
    radio.addEventListener('change', () => {
      document.querySelectorAll('.radioCard').forEach(c => c.classList.remove('selectat'))
      radio.closest('.radioCard')?.classList.add('selectat')
      livrare = costuriLiv[radio.value]
      redesenaSumar()
    })
  })

  document.getElementById('backToCart')?.addEventListener('click', () => location.href = 'cart.html')
  document.getElementById('backToStep1')?.addEventListener('click', () => mergiLa(1))
  document.getElementById('backToStep2')?.addEventListener('click', () => mergiLa(2))
  document.getElementById('toStep3')?.addEventListener('click', () => mergiLa(3))

  document.getElementById('toStep2')?.addEventListener('click', () => {
    if (!campNecesar('firstName', 'First name')) return
    if (!campNecesar('lastName', 'Last name')) return
    if (!campNecesar('email', 'Email')) return
    if (!campNecesar('address', 'Address')) return
    if (!campNecesar('city', 'City')) return
    if (!campNecesar('zip', 'ZIP code')) return
    mergiLa(2)
  })

  document.getElementById('placeOrder')?.addEventListener('click', () => {
    if (!campNecesar('cardName', 'Cardholder name')) return
    let cn = document.getElementById('cardNumber')
    if (cn && cn.value.replace(/\s/g, '').length < 16) {
      cn.classList.add('eroare')
      arataMesaj('Enter a valid card number', 'err')
      return
    }
    if (!campNecesar('expiry', 'Expiry')) return
    if (!campNecesar('cvv', 'CVV')) return

    let on = document.getElementById('orderNumber')
    if (on) on.textContent = '#JH' + Date.now().toString().slice(-8)

    salveazaCos([])
    document.getElementById('step3')?.classList.remove('activ')
    let i3 = document.getElementById('step-ind-3')
    if (i3) { i3.classList.remove('activ'); i3.classList.add('terminat') }
    document.getElementById('stepSuccess')?.classList.add('activ')
    document.getElementById('line-1')?.classList.add('terminat')
    document.getElementById('line-2')?.classList.add('terminat')
    document.getElementById('orderSummary')?.style.setProperty('display', 'none')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  })

  document.getElementById('cardNumber')?.addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '').slice(0, 16)
    this.value = v.replace(/(.{4})/g, '$1 ').trim()
  })
  document.getElementById('expiry')?.addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '').slice(0, 4)
    if (v.length >= 3) v = v.slice(0, 2) + ' / ' + v.slice(2)
    this.value = v
  })

  document.querySelectorAll('.formInput').forEach(i => {
    i.addEventListener('input', () => i.classList.remove('eroare'))
  })

  redesenaSumar()
}

let initCont = () => {

  let schimbaTab = (nume) => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('activ'))
    document.querySelectorAll('.wrapFormCont').forEach(f => f.classList.remove('activ'))
    document.getElementById('tab-' + nume)?.classList.add('activ')
    document.getElementById('form-' + nume)?.classList.add('activ')
  }

  let emailValid = (e) => e.includes('@') && e.includes('.')

  document.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => schimbaTab(btn.dataset.tab))
  })
  document.querySelectorAll('.contSchimbaLink').forEach(a => {
    a.addEventListener('click', (e) => { e.preventDefault(); schimbaTab(a.dataset.tab) })
  })

  document.querySelectorAll('.btnLoginSocial').forEach(btn => {
    btn.addEventListener('click', () => {
      let prov = btn.dataset.provider
      arataMesaj('Connecting with ' + prov + '…', '')
      setTimeout(() => {
        arataMesaj('Signed in with ' + prov, 'ok')
        setTimeout(() => location.href = 'shop.html', 1000)
      }, 1000)
    })
  })

  document.getElementById('loginBtn')?.addEventListener('click', () => {
    let email = document.getElementById('loginEmail').value.trim()
    let parola = document.getElementById('loginPassword').value
    document.querySelectorAll('#form-login .formInput').forEach(i => i.classList.remove('eroare'))
    if (!emailValid(email)) {
      document.getElementById('loginEmail').classList.add('eroare')
      arataMesaj('Enter a valid email', 'err')
      return
    }
    if (!parola) {
      document.getElementById('loginPassword').classList.add('eroare')
      arataMesaj('Enter your password', 'err')
      return
    }
    arataMesaj('Welcome back!', 'ok')
    setTimeout(() => location.href = 'shop.html', 1200)
  })

  document.getElementById('registerBtn')?.addEventListener('click', () => {
    let prenume = document.getElementById('regFirst').value.trim()
    let nume = document.getElementById('regLast').value.trim()
    let email = document.getElementById('regEmail').value.trim()
    let parola = document.getElementById('regPassword').value
    let conf = document.getElementById('regConfirm').value
    document.querySelectorAll('#form-register .formInput').forEach(i => i.classList.remove('eroare'))
    if (!prenume) { document.getElementById('regFirst').classList.add('eroare'); arataMesaj('First name is required', 'err'); return }
    if (!nume) { document.getElementById('regLast').classList.add('eroare'); arataMesaj('Last name is required', 'err'); return }
    if (!emailValid(email)) { document.getElementById('regEmail').classList.add('eroare'); arataMesaj('Valid email required', 'err'); return }
    if (parola.length < 8) { document.getElementById('regPassword').classList.add('eroare'); arataMesaj('Password must be 8+ characters', 'err'); return }
    if (parola !== conf) { document.getElementById('regConfirm').classList.add('eroare'); arataMesaj("Passwords don't match", 'err'); return }
    arataMesaj('Welcome to Joyhaus, ' + prenume + '!', 'ok')
    setTimeout(() => location.href = 'shop.html', 1500)
  })

  if (paramUrl('tab') === 'register') schimbaTab('register')
}

let initContact = () => {
  document.getElementById('sendMsgBtn')?.addEventListener('click', () => {
    let prenume = document.getElementById('cFirst').value.trim()
    let email = document.getElementById('cEmail').value.trim()
    let subiect = document.getElementById('cSubject').value
    let mesaj = document.getElementById('cMessage').value.trim()

    if (!prenume) { arataMesaj('Enter your first name', 'err'); return }
    if (!email || !email.includes('@')) { arataMesaj('Enter a valid email', 'err'); return }
    if (!subiect) { arataMesaj('Choose a subject', 'err'); return }
    if (mesaj.length < 10) { arataMesaj('Message must be at least 10 characters', 'err'); return }

    arataMesaj("Message sent! We'll be in touch within 24 hours.", 'ok')
      ;['cFirst', 'cLast', 'cEmail', 'cSubject', 'cMessage'].forEach(id => {
        let el = document.getElementById(id)
        if (el) el.value = ''
      })
  })
}

document.addEventListener('DOMContentLoaded', () => {
  actualizeazaNumar()
  initAntet()
  initAbonare()

  let pagina = (document.body.dataset.pagina || '').toLowerCase()

  if (pagina === 'principal') initPrincipal()
  else if (pagina === 'magazin') initMagazin()
  else if (pagina === 'produs') initProdus()
  else if (pagina === 'cos') initCos()
  else if (pagina === 'comanda') initComanda()
  else if (pagina === 'cont') initCont()
  else if (pagina === 'contact') initContact()

})