const trizData = {
    1: { title: "1. Segmentation", desc: "Divide an object into independent parts or separate it.\n\n ●Modular furniture: large furniture split into parts for easier transport and assembly \n ●Multi-stage rockets: empty fuel tanks are jettisoned to reduce weight and increase efficiency \n ●Hard disk partitions: one storage space divided by purpose to optimize data management " },
    2: { title: "2. Taking out", desc: "Separate only the necessary part, or remove the unnecessary part.\n\n ●Air conditioner outdoor unit: only the noisy, heat-generating compressor is installed outside the building \n ●Vitamin supplements: concentrate only the specific nutrients the body needs, instead of eating whole foods \n ●UV-blocking coating on sunglasses: lets visible light through and selectively filters out only the harmful UV rays" },
    3: { title: "3. Local quality", desc: "Make each part of an object perform a different useful function.\n\n ●Pencil with an eraser: only the end has the erasing function \n ●Kids' zone in a restaurant: instead of one uniform atmosphere, the space is divided by zone according to who uses it \n ●Hybrid hiking apparel fabric: mesh for sweaty underarms, windproof material for the chest area exposed to wind " },
    4: { title: "4. Asymmetry", desc: "Change a symmetrical shape to an asymmetrical one, or increase the degree of asymmetry.\n\n ●Ergonomic mouse: an asymmetrical design tilted to one side to fit the curve of the hand, reducing wrist fatigue \n ●Asymmetrical parking lines: a parking space with extra room on one side so the car door can be opened easily \n ● Flat-foot correction shoes: different heel heights on the inner and outer sides of the foot to correct the walking pattern" },
    5: { title: "5. Merging", desc: "Merge or combine identical or similar objects.\n\n ●Multifunction printer: printer, scanner, copier, and fax combined in one machine to save space \n ●All-in-one shampoo: shampoo and conditioner in one bottle to cut washing time and steps \n ●Touchscreen: combines the display (output) and keyboard (input) into one screen for intuitive operation " },
    6: { title: "6. Universality", desc: "Make one object perform several different functions.\n\n ●Smartphone camera: a phone that fully replaces a professional camera, camcorder, and voice recorder \n ●Air conditioner with air purifier: reinforced filters inside the cooling unit manage indoor air quality without a separate air purifier \n ●Sofa bed: used as a living room sofa by day and converted into a bed at night, reducing the space the furniture takes up" },
    7: { title: "7. Nesting", desc: "Place an object inside another object, or pass it through another.\n\n ●Russian nesting dolls (Matryoshka): dolls of different sizes fit inside one another, drastically reducing storage space \n ●Antennas/selfie sticks: multiple tube sections slide in and out of each other to adjust length and improve portability \n ●Stackable kitchen containers: bowls stacked by size to minimize cupboard storage space" },
    8: { title: "8. Counterweight", desc: "Offset the harmful action of an object with a counterweight.\n\n ● Counterweight that balances the weight of an elevator\n ● The heavy counterweight at the rear of a forklift\n ● A crane's balance-maintaining device" },
    9: { title: "9. Prior Anti-Action", desc: "Offset a harmful action in advance with an opposing action.\n\n ● Tension applied to rebar in advance before pouring concrete\n ● A container pressurized in advance for cushioning\n ● Reverse stress applied in advance to areas where impact is expected" },
    10: { title: "10. Prior Action", desc: "Perform the required action, in whole or in part, in advance.\n\n ● Preparing ingredients ahead of time before cooking\n ● Adhesive pre-applied to the back of sticky notes\n ● Surgical tools laid out and prepared before an operation" },
    11: { title: "11. Prior Compensation", desc: "Compensate in advance for an expected harmful change.\n\n ● A car's airbag system\n ● A backup generator for emergencies\n ● Cushioning packaging material to prevent damage from drops" },
    12: { title: "12. Equipotentiality", desc: "Limit the vertical movement of an object to minimize energy consumption.\n\n ● A factory conveyor belt system\n ● Canal locks for ships to pass through\n ● Height adjustment of a car lift in an auto repair shop" },
    13: { title: "13. The Other Way Round", desc: "Reverse the object or the process.\n\n ● A treadmill, where the floor moves instead of the person running\n ● Holding the tool still and rotating the part, instead of fixing the part and rotating the tool\n ● A ketchup container stored upside down" },
    14: { title: "14. Spheroidality/Curvature", desc: "Change straight lines to curves or spheres.\n\n ● The structure of an arch bridge\n ● The streamlined design of a car to reduce air resistance\n ● The ball at the tip of a ballpoint pen" },
    15: { title: "15. Dynamics", desc: "Change an object or environment so that it can move.\n\n ● Wheels that fold up when an airplane is in flight (landing gear)\n ● A chair whose angle adjusts to the body shape\n ● Folding umbrellas or tent poles" },
    16: { title: "16. Partial or Excessive Actions", desc: "Solve a problem by performing an action only partially, or by doing slightly more than needed.\n\n ● Applying paint generously, then scraping off the excess\n ● Drilling a hole a little too big, then filling it in\n ● Overfilling first, then removing the excess to reach a precise amount" },
    17: { title: "17. Another Dimension", desc: "Change a 2D object into a 3D one.\n\n ● Converting a flat parking lot into a multi-level parking tower\n ● Designing a single-layer circuit board as a multilayer board (MLB)\n ● Changing a straight staircase into a spiral staircase" },
    18: { title: "18. Mechanical Vibration", desc: "Apply mechanical vibration to an object.\n\n ● The fine vibration of an electric toothbrush\n ● A vibrator that removes air bubbles when pouring concrete\n ● An ultrasonic cleaner" },
    19: { title: "19. Periodic Action", desc: "Repeat or vary an object's action periodically.\n\n ● The intermittent warning sound of a siren\n ● The repeated striking of an impact wrench\n ● Flashing emergency lights" },
    20: { title: "20. Continuity of Useful Action", desc: "Keep an object's action running without interruption to increase its effectiveness.\n\n ● A fountain pen whose ink never runs out\n ● A 24-hour automated production line in a factory\n ● A calculator that keeps working on solar charging" },
    21: { title: "21. Skipping", desc: "Perform an operation at high speed to avoid a harmful action.\n\n ● Fast molding before cooling in plastic injection\n ● Ultra-high-speed dental drills (reducing pain)\n ● Processing heat-sensitive materials at high temperature in an instant" },
    22: { title: "22. Blessing in Disguise", desc: "Convert a harmful action into a useful one.\n\n ● District heating systems that use waste heat\n ● Vaccines and drugs made by diluting poison\n ● Noise-canceling that fights noise with noise" },
    23: { title: "23. Feedback", desc: "Return a system's output to its input to control it.\n\n ● An air conditioner that stops running at the set temperature\n ● A water purifier that stops automatically when the water level is full\n ● A car's rear parking sensor alarm" },
    24: { title: "24. Intermediary", desc: "Insert another object between two objects.\n\n ● Kitchen mitts for holding a hot pot\n ● An adapter connecting a computer and a monitor\n ● A filter to protect a lens" },
    25: { title: "25. Self-service", desc: "Let an object perform a useful action itself or prevent a harmful one.\n\n ● Self-healing paint (scratch repair)\n ● Eco-friendly plastic bags that decompose automatically after use\n ● Self-sharpening blades" },
    26: { title: "26. Copying", desc: "Use an inexpensive copy instead of an expensive original object.\n\n ● A 3D model made before constructing a real building\n ● Imitation jewelry used instead of costly gems\n ● Flight simulation using virtual reality (VR)" },
    27: { title: "27. Cheap Short-lived Objects", desc: "Use cheap, short-lived objects instead of expensive, long-lived ones.\n\n ● Disposable paper cups and plates\n ● Disposable surgical gloves and masks\n ● Use-and-throw-away disposable razors" },
    28: { title: "28. Mechanics Substitution", desc: "Replace mechanical means with optical, acoustic, or electromagnetic means.\n\n ● A fingerprint scanner instead of a physical key\n ● An electronic quartz watch instead of a mechanical watch\n ● Wireless communication technology instead of wired connections" },
    29: { title: "29. Pneumatics and Hydraulics", desc: "Replace solid parts with gas or liquid structures.\n\n ● Air suspension that uses an air bag instead of a metal spring\n ● Air-filled bubble wrap for packaging\n ● A hydraulic brake system" },
    30: { title: "30. Flexible Shells and Thin Films", desc: "Cover a solid surface with a thin, flexible film.\n\n ● Plastic wrap to keep food fresh\n ● Screen protector film for smartphones\n ● An air-supported roof structure over a tennis court (air dome)" },
    31: { title: "31. Porous Materials", desc: "Make an object porous or use porous materials.\n\n ● A sponge that absorbs water well\n ● Lightweight, well-insulating Styrofoam\n ● An activated carbon filter that removes harmful substances" },
    32: { title: "32. Color Changes", desc: "Change the color of an object to show its state visually.\n\n ● A frying pan indicator that changes color when heated\n ● Sunglasses that change color depending on the amount of UV light\n ● A diaper line that changes color depending on moisture content" },
    33: { title: "33. Homogeneity", desc: "Insert another substance between two objects, or use the same substance.\n\n ● A diamond tool made of the same material for processing diamonds\n ● Transplanting a patient's own cells to reduce rejection\n ● Using a welding rod with the same composition as the base metal when welding" },
    34: { title: "34. Discarding and Recovering", desc: "Discard an object's action or restore it to its original state.\n\n ● Rocket fuel tanks that are discarded after use (stage separation)\n ● Capsule medicine that dissolves in water and disappears\n ● Restoring shape using shape-memory alloys" },
    35: { title: "35. Parameter Changes", desc: "Change an object's physical state, concentration, density, flexibility, and so on.\n\n ● Converting liquid soap into foam for use\n ● Melting solid metal into a liquid state for casting\n ● Applying rubber material to areas that need flexibility" },
    36: { title: "36. Phase Transitions", desc: "Use changes in a substance's physical state (solid, liquid, gas).\n\n ● A refrigerator that uses the heat of vaporization of a refrigerant\n ● Using the expansion force of water as it freezes\n ● PC cooling with a heat pipe" },
    37: { title: "37. Thermal Expansion", desc: "Use differences in thermal expansion coefficients.\n\n ● A bimetal thermostat that uses the difference in expansion between two metals\n ● A glass jar whose lid opens when hot water is poured over it\n ● Designing the gaps at railway joints" },
    38: { title: "38. Strong Oxidants", desc: "Use oxygen or strong oxidants to enhance chemical reactions.\n\n ● An oxygen generator inside a submarine\n ● Supplying concentrated oxygen for high-altitude flight\n ● Sterilization and disinfection using ozone" },
    39: { title: "39. Inert Atmosphere", desc: "Use an inert gas atmosphere instead of air.\n\n ● Snack bags filled with nitrogen\n ● The inside of a light bulb filled with argon gas\n ● Vacuum-packed food" },
    40: { title: "40. Composite Materials", desc: "Combine materials with different properties to achieve new properties.\n\n ● A light and strong carbon fiber bicycle\n ● Structures combining rebar and concrete\n ● Plywood and sandwich panels" }
            
    // ... 계속 추가 ...
};

function loadImages() {
    // 1. Load 3 random images
    const images = ['randomImage1', 'randomImage2', 'randomImage3'];
    images.forEach(id => {
        const rand = Math.floor(Math.random() * 100000);
        document.getElementById(id).src = `https://picsum.photos/300/300?random=${rand}`;
    });

    // 2. Pick a random TRIZ principle (1-40)
    const trizNumber = Math.floor(Math.random() * 40) + 1;

    const info = trizData[trizNumber] || {
        title: `Principle ${trizNumber}`,
        desc: "No description yet."
    };

    document.getElementById('trizTitle').textContent = info.title;
    document.getElementById('trizDesc').textContent = info.desc;
}

// Events
document.addEventListener('DOMContentLoaded', loadImages);
document.getElementById('refreshButton').addEventListener('click', loadImages);

// Click one image to change only that one
['randomImage1', 'randomImage2', 'randomImage3'].forEach(id => {
    const el = document.getElementById(id);
    el.style.cursor = 'pointer';
    el.title = 'Click to change this image';
    el.addEventListener('click', () => {
        const rand = Math.floor(Math.random() * 100000);
        el.src = `https://picsum.photos/300/300?random=${rand}`;
    });
});

// Click the TRIZ box to change only the principle
function loadTriz() {
    const trizNumber = Math.floor(Math.random() * 40) + 1;
    const info = trizData[trizNumber] || {
        title: `Principle ${trizNumber}`,
        desc: "No description yet."
    };
    document.getElementById('trizTitle').textContent = info.title;
    document.getElementById('trizDesc').textContent = info.desc;
}

const trizBox = document.querySelector('.triz-section');
trizBox.style.cursor = 'pointer';
trizBox.title = 'Click to change the principle';
trizBox.addEventListener('click', loadTriz);

