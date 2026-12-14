const questionBank = {
	Biology: [
		{ question: "Which part of a flowering plant absorbs most of the water from the soil?", options: ["The flower", "The root hairs", "The stem", "The fruit"], answer: 1, explanation: "Root hairs increase the root's surface area, helping it absorb water and mineral salts from the soil." },
		{ question: "What is the main function of green leaves in a plant?", options: ["To absorb water", "To make food", "To hold the plant upright", "To produce seeds"], answer: 1, explanation: "Leaves use sunlight, water and carbon dioxide to make food through photosynthesis." },
		{ question: "Which of these is a vertebrate?", options: ["Earthworm", "Snail", "Lizard", "Butterfly"], answer: 2, explanation: "A lizard has a backbone, so it is a vertebrate." }
	],
	English: [
		{ question: "Choose the word that best completes the sentence: Chika _____ to school every morning.", options: ["walk", "walks", "walking", "have walked"], answer: 1, explanation: "With the singular subject 'Chika', the simple present verb takes -s: 'walks'." },
		{ question: "Which word is closest in meaning to 'brave'?", options: ["Courageous", "Careless", "Quiet", "Tired"], answer: 0, explanation: "'Courageous' means showing courage, which is the same as being brave." },
		{ question: "Identify the adjective in this sentence: The clever girl solved the puzzle.", options: ["girl", "solved", "puzzle", "clever"], answer: 3, explanation: "'Clever' describes the noun 'girl', so it is an adjective." }
	],
	PVS: [
		{ question: "Which tool is most suitable for loosening soil around young plants?", options: ["Hoe", "Sewing needle", "Spanner", "Paintbrush"], answer: 0, explanation: "A hoe is a farm tool used for loosening soil and removing weeds." },
		{ question: "Which of these is a source of protein in a balanced diet?", options: ["Cassava", "Beans", "Sugar", "Palm oil"], answer: 1, explanation: "Beans are rich in protein, which the body uses for growth and repair." },
		{ question: "What should be done first before planting a seed in a container?", options: ["Fill it with suitable soil", "Cover the drainage hole", "Place it in a cupboard", "Remove all the soil"], answer: 0, explanation: "Start by preparing the container with suitable soil so the seed has a medium in which to grow." }
	],
	Mathematics: [
		{ question: "What is ¾ of 28?", options: ["7", "14", "21", "24"], answer: 2, explanation: "One quarter of 28 is 7, so three quarters is 3 × 7 = 21." },
		{ question: "A rectangle is 8 cm long and 5 cm wide. What is its perimeter?", options: ["13 cm", "26 cm", "40 cm", "80 cm"], answer: 1, explanation: "Perimeter = 2 × (length + width) = 2 × (8 + 5) = 26 cm." },
		{ question: "Solve: 3x + 4 = 19", options: ["x = 3", "x = 5", "x = 7", "x = 15"], answer: 1, explanation: "Subtract 4 from both sides to get 3x = 15, then divide by 3: x = 5." }
	],
	Physics: [
		{ question: "Which instrument is used to measure temperature?", options: ["Thermometer", "Barometer", "Ammeter", "Metre rule"], answer: 0, explanation: "A thermometer measures how hot or cold something is." },
		{ question: "What is the SI unit of force?", options: ["Joule", "Watt", "Newton", "Metre"], answer: 2, explanation: "Force is measured in newtons, named after the scientist Isaac Newton." },
		{ question: "Which form of energy helps us see objects?", options: ["Sound energy", "Light energy", "Chemical energy", "Heat energy"], answer: 1, explanation: "Light energy enters our eyes and allows us to see objects." }
	],
	Chemistry: [
		{ question: "Which of these is a mixture?", options: ["Pure water", "Oxygen", "Air", "Gold"], answer: 2, explanation: "Air is a mixture of gases, mainly nitrogen and oxygen." },
		{ question: "What happens to ice when it is heated to its melting point?", options: ["It becomes a gas immediately", "It changes into liquid water", "It turns into salt", "It disappears"], answer: 1, explanation: "At its melting point, solid ice changes state into liquid water." },
		{ question: "Which material is attracted to a magnet?", options: ["Wood", "Glass", "Iron", "Rubber"], answer: 2, explanation: "Iron is a magnetic material and is attracted to a magnet." }
	],
	"Basic Science": [
		{ question: "Which organ pumps blood around the human body?", options: ["Lungs", "Heart", "Kidney", "Stomach"], answer: 1, explanation: "The heart pumps blood through blood vessels to the rest of the body." },
		{ question: "Which of these is a renewable source of energy?", options: ["Coal", "Petrol", "Sunlight", "Kerosene"], answer: 2, explanation: "Sunlight is naturally replenished and is a renewable energy source." },
		{ question: "Which change can help prevent the spread of malaria?", options: ["Leaving water to collect in cans", "Sleeping under an insecticide-treated net", "Keeping windows open at night", "Sharing drinking cups"], answer: 1, explanation: "An insecticide-treated net helps protect people from mosquito bites while they sleep." }
	],
	"Basic Technology": [
		{ question: "Which tool is used to drive a nail into wood?", options: ["Hammer", "File", "Pliers", "Chisel"], answer: 0, explanation: "A hammer is designed for striking nails into wood and other materials." },
		{ question: "Which material is a good electrical conductor?", options: ["Copper", "Dry wood", "Plastic", "Rubber"], answer: 0, explanation: "Copper allows electric current to flow easily and is commonly used in wires." },
		{ question: "What is the main purpose of a safety helmet on a building site?", options: ["To keep the head safe from injury", "To make workers taller", "To carry tools", "To protect the feet"], answer: 0, explanation: "A safety helmet protects the head from falling objects and accidental impacts." }
	],
	"Business Studies": [
		{ question: "A person who buys goods or services for use is called a:", options: ["Producer", "Consumer", "Wholesaler", "Manufacturer"], answer: 1, explanation: "A consumer is the person who buys or uses goods and services." },
		{ question: "Which document shows the details of goods sold and the amount owed?", options: ["Invoice", "Timetable", "Map", "Diary"], answer: 0, explanation: "An invoice records goods sold, their prices and the amount due from the buyer." },
		{ question: "Money received by a business from sales is called:", options: ["Capital", "Revenue", "Discount", "Debt"], answer: 1, explanation: "Revenue is the income a business earns, often from selling goods or services." }
	],
	PHE: [
		{ question: "Which activity is best for improving heart and lung fitness?", options: ["Jogging", "Sleeping", "Reading", "Drawing"], answer: 0, explanation: "Jogging is an aerobic activity that exercises the heart and lungs." },
		{ question: "What should you do before taking part in vigorous exercise?", options: ["Warm up", "Eat a very large meal", "Hold your breath", "Avoid drinking water all day"], answer: 0, explanation: "A warm-up prepares the body for activity and helps reduce the risk of injury." },
		{ question: "Which nutrient is the body's main source of energy for daily activities?", options: ["Carbohydrate", "Water", "Vitamins", "Minerals"], answer: 0, explanation: "Carbohydrates are an important energy source for the body." }
	],
	"Nigerian History": [
		{ question: "Who was Nigeria's first President after independence?", options: ["Dr Nnamdi Azikiwe", "Chief Obafemi Awolowo", "Alhaji Ahmadu Bello", "Sir Abubakar Tafawa Balewa"], answer: 0, explanation: "Dr Nnamdi Azikiwe became Nigeria's first President in 1963." },
		{ question: "In which year did Nigeria gain independence from Britain?", options: ["1957", "1960", "1963", "1970"], answer: 1, explanation: "Nigeria became independent on 1 October 1960." },
		{ question: "What is celebrated in Nigeria on 1 October each year?", options: ["Children's Day", "Democracy Day", "Independence Day", "Workers' Day"], answer: 2, explanation: "Nigeria celebrates Independence Day on 1 October." }
	]
};

const lessonContent = {
	Biology: [
		["Nutrition in plants", "Green plants make glucose by photosynthesis in chlorophyll-containing leaves. They need light, water and carbon dioxide; oxygen is released.", "A plant kept in darkness cannot photosynthesise normally because it has no light energy.", "State the raw materials needed for photosynthesis.", "Water and carbon dioxide; light supplies energy."],
		["Nutrition in animals", "A balanced diet contains carbohydrates, proteins, fats and oils, vitamins, minerals, water and roughage in suitable amounts.", "Beans supply protein for growth and tissue repair; cassava supplies carbohydrate for energy.", "Name one nutrient for growth and one for energy.", "Protein supports growth and repair; carbohydrate supplies energy."],
		["Transport and excretion", "The heart pumps blood through arteries, veins and capillaries. The kidneys filter wastes and excess water from the blood to form urine.", "Blood travels from the heart to the body in arteries and returns in veins.", "Name the organ that filters blood and the organ that pumps it.", "The kidneys filter blood; the heart pumps it."],
		["Reproduction and growth", "Flowering plants reproduce using flowers. Pollination transfers pollen to a stigma; fertilisation follows when male and female cells unite.", "After fertilisation, the ovule develops into a seed and the ovary develops into a fruit.", "What is pollination, and what may the ovule become?", "Pollination is pollen transfer to a stigma; the ovule may become a seed."],
		["Ecology and the environment", "A habitat is where an organism lives. Food chains show feeding relationships and arrows point from food to the organism that eats it.", "In grass → grasshopper → frog, the grasshopper obtains energy from grass.", "Draw a three-organism food chain from a plant to a predator.", "Example: grass → grasshopper → frog; arrows point towards the consumer."],
		["Heredity and variation", "Heredity is the passing of characteristics from parents to offspring. Variation means differences among individuals of the same kind.", "Offspring may inherit eye colour from their parents but differ in height because of genes and environment.", "Give one inherited characteristic and explain variation.", "Eye colour can be inherited; variation is difference among individuals of a species."],
		["The human respiratory system", "The respiratory system brings oxygen into the body and removes carbon dioxide. Air passes through the nose, windpipe and air tubes to the lungs.", "During breathing in, the chest expands and air moves into the lungs.", "Name the gas the body takes in for respiration.", "Oxygen is taken in and used by body cells."],
		["The skeleton and movement", "The skeleton supports the body, protects delicate organs and works with muscles to produce movement. Joints are places where bones meet.", "The skull protects the brain, while the knee joint allows the leg to bend.", "State one function of the skeleton.", "It supports the body, protects organs or helps movement."],
		["The human circulatory system", "Blood carries oxygen, digested food and wastes around the body. The heart pumps blood through blood vessels.", "After oxygen enters the blood in the lungs, blood carries it to body cells.", "What does the heart do in circulation?", "It pumps blood around the body."],
		["Sense organs and response", "Sense organs detect changes around us. The brain receives messages from the sense organs and helps the body respond.", "When a hand touches something very hot, nerves carry a message and the hand is quickly pulled away.", "Which organ receives and interprets messages from the senses?", "The brain."],
		["Microorganisms and disease", "Microorganisms are tiny living things. Some cause disease, while others are useful in food production and decomposition.", "Yeast helps dough rise, while some disease-causing microbes can spread through dirty water.", "Give one way to reduce the spread of harmful microbes.", "Wash hands with soap and use clean water."],
		["Soil and soil fertility", "Soil contains mineral particles, air, water and decayed organic matter. Fertile soil supports healthy plant growth.", "Adding compost returns nutrients and organic matter to garden soil.", "What is one way to improve soil fertility?", "Add compost or manure, or use suitable crop rotation."],
		["Adaptation and survival", "Adaptations are features or behaviours that help organisms survive in their habitats.", "A cactus has a thick stem that stores water in a dry environment.", "How does a cactus's thick stem help it survive?", "It stores water for dry periods."]
	],
	English: [
		["Parts of speech", "Nouns name people, places or things; verbs express action or state; adjectives describe nouns; adverbs modify verbs, adjectives or other adverbs.", "In “The careful pupil writes neatly,” careful describes pupil and neatly describes writes.", "Identify the adjective and adverb in: The careful pupil writes neatly.", "Careful is the adjective; neatly is the adverb."],
		["Tenses and concord", "Keep subject and verb in agreement. Use the simple present for habits, the past for completed actions and the future for actions yet to happen.", "“Chika walks daily” uses a singular subject and a present-tense verb ending in -s.", "Correct: They goes to school every day.", "They go to school every day; plural they takes go."],
		["Sentence types and clauses", "A simple sentence has one main clause. A compound sentence joins independent clauses; a complex sentence includes a dependent clause.", "“I studied because the test was near” is complex: because the test was near depends on the main clause.", "Classify: We finished our work, and we went home.", "Compound; it joins two independent clauses with and."],
		["Punctuation and capitalization", "Start sentences and proper nouns with capital letters. Use commas for items, apostrophes for possession or contractions, and full stops to end statements.", "“Ada’s books are new.” The apostrophe marks possession.", "Punctuate: on monday ada bought rice beans and yam.", "On Monday, Ada bought rice, beans and yam."],
		["Vocabulary and figures of speech", "Use context to infer word meaning. A simile compares using like or as; a metaphor describes one thing as another.", "“The child is as brave as a lion” is a simile because it uses as.", "Identify the figure of speech: The classroom was a beehive.", "Metaphor; the busy classroom is compared directly to a beehive."],
		["Reading comprehension and summary", "Read for the main idea, supporting details, tone and meaning in context. A summary keeps only essential points in your own words.", "If a passage describes a damaged footbridge and a community repair, its main idea may be community action to improve safety.", "Write a one-sentence summary of a short passage without adding your opinion.", "Keep the central point and key fact; omit examples and personal comments."],
		["Pronouns and reference words", "Pronouns replace nouns. A pronoun should clearly agree with the noun it refers to.", "“Ngozi brought her book” uses her to refer to Ngozi.", "Replace the repeated name with a pronoun: Musa said Musa was ready.", "Musa said he was ready."],
		["Active and passive voice", "In active voice, the subject does the action. In passive voice, the subject receives the action.", "Active: The boy kicked the ball. Passive: The ball was kicked by the boy.", "Change to passive voice: The teacher praised Ada.", "Ada was praised by the teacher."],
		["Direct and reported speech", "Direct speech gives a speaker's exact words in quotation marks. Reported speech tells what someone said without quoting the exact words.", "Direct: Ada said, “I am ready.” Reported: Ada said that she was ready.", "Report: Chika said, “I am tired.”", "Chika said that she was tired."],
		["Prepositions and conjunctions", "Prepositions show relationships such as place or time. Conjunctions join words, phrases or clauses.", "The book is on the table; on shows place. I studied and I passed; and joins ideas.", "Choose the preposition: The bag is ___ the chair. (under / because)", "Under; it shows where the bag is."],
		["Question tags", "A question tag is a short question added to a statement. Positive statements usually take negative tags, and negative statements take positive tags.", "“You are ready, aren't you?” uses a negative tag after a positive statement.", "Add a question tag: She is your sister, ___?", "She is your sister, isn't she?"],
		["Formal and informal letter writing", "A formal letter uses polite, respectful language and a clear purpose. An informal letter uses a friendly tone for someone you know.", "A letter to a school principal should use a formal greeting and respectful language.", "Should a letter requesting permission from a principal be formal or informal?", "Formal, because it is an official request to a school authority."],
		["Essay and paragraph writing", "A good paragraph develops one main idea with supporting details. An essay has an introduction, connected body paragraphs and a conclusion.", "In an essay about clean water, each paragraph can explain one benefit or challenge.", "What should a strong paragraph mainly develop?", "One clear main idea supported with relevant details."],
		["Oral English and pronunciation", "Clear speech uses understandable pronunciation, stress and intonation. Word stress can distinguish meaning and help listeners understand.", "In a question, a speaker's voice may rise at the end to show that an answer is expected.", "Why is clear pronunciation important when speaking?", "It helps listeners understand the words and message."],
		["Synonyms, antonyms and word formation", "Synonyms have similar meanings; antonyms have opposite meanings. Prefixes and suffixes can change a word's meaning or form.", "“Happy” and “glad” are synonyms; “happy” and “sad” are antonyms.", "Give an antonym of “early.”", "Late."]
	],
	PVS: [
		["Food, nutrition and meal planning", "Plan balanced meals using local foods from the major nutrient groups. Safe food handling includes clean hands, utensils and storage.", "Rice with beans and vegetables provides energy, protein, vitamins and fibre.", "Suggest a balanced local lunch and name two nutrients it provides.", "Example: rice, beans and vegetables; carbohydrate, protein and vitamins."],
		["Food preservation", "Preservation slows spoilage by reducing moisture or microbial growth. Methods include drying, refrigeration, salting and proper canning.", "Drying fish removes moisture that many spoilage microorganisms need to multiply.", "Choose one preservation method for fish and explain why it works.", "Drying removes moisture and slows microbial growth."],
		["Clothing and textiles", "Fibres are made into yarn and fabric. Choose clothes for weather, activity, comfort and care instructions; mend small tears promptly.", "Cotton absorbs moisture and is comfortable in warm weather.", "Why is cotton suitable for a hot day?", "It is breathable and absorbs moisture, helping comfort in warm weather."],
		["Family needs and resource management", "Families make choices with limited time, money and resources. A simple budget lists income, needs, planned spending and savings.", "With ₦5,000, set aside essentials first, compare prices and keep a small amount for savings.", "Name two benefits of planning a household budget.", "It helps control spending and prioritise needs or savings."],
		["Home safety and hygiene", "Keep floors dry, store sharp tools safely, label household chemicals and maintain clean kitchens and bathrooms.", "If a liquid spills, keep people away and clean it promptly to prevent slips.", "Give two ways to reduce accidents in a kitchen.", "Keep floors dry and store knives or hot items safely."],
		["Consumer education", "Compare quality, quantity, price, expiry date and labels before buying. Keep receipts and report unsafe goods through appropriate channels.", "A lower unit price can be found by dividing total cost by the number of units.", "A 2 kg bag costs ₦3,000. What is its price per kilogram?", "₦3,000 ÷ 2 = ₦1,500 per kilogram."],
		["Kitchen tools and equipment", "Choose kitchen tools for their correct purpose and clean them after use. Handle sharp and hot equipment carefully.", "Use a grater to shred vegetables and a chopping board to protect the work surface.", "Which tool should you use to grate carrots?", "A grater, used carefully on a stable surface."],
		["Cooking methods", "Cooking methods include boiling, steaming, baking and frying. Choose a method that suits the food and use heat safely.", "Steaming vegetables cooks them with hot water vapour.", "Which cooking method uses hot water vapour?", "Steaming."],
		["Meal service and table setting", "A tidy table setting places clean eating utensils where they can be reached safely and comfortably.", "Place a plate in front of each person and a clean spoon beside it.", "Why should eating utensils be clean before a meal?", "To prevent dirt and harmful microbes from getting into food."],
		["Laundry and fabric care", "Read care labels and sort clothes by colour and fabric before washing. Correct care helps clothes last longer.", "Separate a new dark-coloured shirt from white clothes to reduce colour transfer.", "Why sort clothes before washing?", "To protect fabrics and prevent colours from staining other clothes."],
		["Personal grooming and hygiene", "Personal hygiene includes bathing, oral care, clean clothing and keeping nails clean.", "Brushing teeth regularly helps remove food particles and reduce tooth decay.", "Name one habit that helps keep teeth healthy.", "Brush teeth regularly with a clean toothbrush and toothpaste."],
		["Child development and family relationships", "Children grow physically, socially and emotionally. Caring family relationships provide support, guidance and safety.", "A caregiver supports a young child's development by providing nutritious food and encouragement.", "Name one need that supports a child's healthy growth.", "Nutritious food, safety, care, education or affection."],
		["Home care and cleaning", "Regular cleaning removes dirt and helps keep rooms hygienic. Use cleaning products as directed and never mix unknown chemicals.", "Sweep the floor first, then wipe it with clean water and a suitable cleaner.", "Why should cleaning products be used according to their labels?", "To use them safely and avoid harm or damage."],
		["Food hygiene and kitchen safety", "Keep food covered, wash hands and separate raw foods from cooked foods. Turn pot handles inward and keep children away from hot surfaces.", "Use a clean board for cooked food rather than the board used for raw meat.", "Why keep raw and cooked foods separate?", "To reduce the spread of harmful microbes from raw food to cooked food."],
		["Needlework and simple repairs", "Basic sewing skills can repair clothes and household fabrics. Use needles carefully and store them safely after use.", "A small tear can be closed with neat hand stitches.", "What can hand stitching be used for?", "It can join fabric or repair a small tear."],
		["Home budgeting and wise spending", "A household budget plans how available money will meet needs, savings and other spending. Compare prices before buying.", "Writing down expected income and essential expenses helps a family plan its spending.", "What is one reason to make a household budget?", "To plan spending, prioritise needs or avoid spending more than available income."]
	],
	Mathematics: [
		["Fractions, decimals and percentages", "To find a fraction of a quantity, multiply by the numerator and divide by the denominator. Convert percentages to fractions over 100.", "¾ of 28 = 3 × (28 ÷ 4) = 21.", "Find 15% of ₦2,000.", "15/100 × 2,000 = ₦300."],
		["Ratio, rate and proportion", "Simplify ratios by dividing all terms by their highest common factor. For direct proportion, scale both quantities by the same factor.", "12:18 simplifies to 2:3 after dividing both terms by 6.", "Share 40 oranges in the ratio 3:5.", "There are 8 parts; 40 ÷ 8 = 5, so the shares are 15 and 25."],
		["Algebra and equations", "Collect like terms and use inverse operations to solve equations. Whatever operation is applied to one side must also be applied to the other.", "3x + 4 = 19; subtract 4 to get 3x = 15; divide by 3: x = 5.", "Solve 4y − 7 = 13.", "Add 7: 4y = 20; divide by 4: y = 5."],
		["Geometry and angles", "Angles on a straight line total 180°, angles around a point total 360°, and angles in a triangle total 180°.", "A triangle with angles 55° and 65° has third angle 180° − 120° = 60°.", "Find the third angle in a triangle with angles 48° and 72°.", "180° − (48° + 72°) = 60°."],
		["Perimeter, area and volume", "Perimeter is distance around a shape. Rectangle area is length × width; cuboid volume is length × width × height.", "A rectangle 8 cm by 5 cm has perimeter 2(8 + 5) = 26 cm and area 8 × 5 = 40 cm².", "Find the area of a 9 cm by 4 cm rectangle.", "9 × 4 = 36 cm²."],
		["Statistics and probability", "Mean = total ÷ number of values; median is the middle ordered value; mode occurs most often. Probability = favourable outcomes ÷ total equally likely outcomes.", "For 2, 3, 3, 8, the mean is 16 ÷ 4 = 4, median is 3 and mode is 3.", "Find the mean of 4, 6, 8 and 10.", "(4 + 6 + 8 + 10) ÷ 4 = 7."],
		["Integers and directed numbers", "Positive numbers are greater than zero and negative numbers are less than zero. When adding numbers with different signs, find the difference and keep the sign of the number with the greater size.", "−3 + 8 = 5 because 8 is 3 more than 3 and is positive.", "Calculate −7 + 12.", "12 − 7 = 5, and 12 has the greater size, so the answer is 5."],
		["Indices and standard form", "An index tells how many times a number is multiplied by itself. Standard form writes a number as a value from 1 up to 10 multiplied by a power of 10.", "2³ = 2 × 2 × 2 = 8.", "Evaluate 3².", "3² = 3 × 3 = 9."],
		["Expansion and factorisation", "Expansion uses multiplication to remove brackets. Factorisation writes an expression as a product by taking out a common factor.", "3(x + 2) = 3x + 6.", "Expand 2(a + 4).", "Multiply 2 by each term: 2a + 8."],
		["Sequences and patterns", "A sequence follows a rule. Find how terms change to identify the rule and use it to continue the pattern.", "In 4, 7, 10, 13, each term increases by 3.", "Write the next term: 5, 9, 13, 17, __.", "The pattern adds 4, so the next term is 21."],
		["Coordinates and graphs", "Coordinates locate points using an ordered pair (x, y). Move along the x-axis first, then up or down the y-axis.", "The point (2, 3) is 2 units across and 3 units up from the origin.", "In which direction do you read the first number in (−2, 4)?", "Along the horizontal x-axis, 2 units left of zero."],
		["Bearings and scale drawing", "A scale drawing represents real distances in a smaller size. Bearings are measured clockwise from north and written with three digits.", "A bearing of 090° points due east.", "What direction does a bearing of 180° show?", "Due south."],
		["Transformations and symmetry", "A transformation changes a shape's position or orientation. Reflection makes a mirror image across a line; rotation turns a shape around a point.", "Reflecting a triangle in a mirror line places its image the same distance on the opposite side.", "What does a reflection produce?", "A mirror image on the opposite side of the mirror line."],
		["Sets and Venn diagrams", "A set is a collection of items. A Venn diagram uses circles to show items that belong to one or more sets.", "If A is the set of even numbers and B is the set of numbers below 5, 2 belongs in both sets.", "What does the overlapping part of two circles in a Venn diagram show?", "Items that belong to both sets."],
		["Geometrical constructions", "Use a ruler and compass carefully to construct lines, angles and shapes. Keep construction arcs visible so the method can be checked.", "A compass can draw a circle with a fixed radius from a chosen centre.", "Which instrument is used to draw a circle with a fixed radius?", "A compass."]
	],
	Physics: [
		["Measurement and units", "Measure length, mass, time and temperature with appropriate instruments. Record a number and a unit, and read scales at eye level.", "A metre rule measures length; a thermometer measures temperature.", "Which instrument measures time, and what is its SI unit?", "A clock or stopwatch; the SI unit is the second (s)."],
		["Motion and forces", "A force is a push or pull. Forces can change an object's motion or shape; friction opposes motion between surfaces.", "A bicycle slows when its brakes create friction against the wheel.", "Name the force that opposes sliding between surfaces.", "Friction."],
		["Work, energy and power", "Work is done when a force moves an object. Energy is the ability to do work; power is the rate of doing work.", "Lifting a box uses chemical energy in muscles to do work against gravity.", "A 20 N force moves a box 3 m. Find the work done.", "Work = force × distance = 20 × 3 = 60 J."],
		["Heat and temperature", "Heat flows from hotter objects to cooler ones. Temperature measures how hot an object is; expansion occurs in many materials when heated.", "A metal spoon in hot tea warms as heat travels from the tea into the spoon.", "In which direction does heat flow between a hot cup and a cool room?", "From the hotter cup to the cooler surroundings."],
		["Light and sound", "Light travels in straight lines and reflects from surfaces. Sound is produced by vibration and needs a medium to travel.", "A clear echo is reflected sound returning after striking a distant surface.", "How is an echo produced?", "Sound reflects from a surface and returns to the listener."],
		["Electricity and magnetism", "A complete circuit allows current to flow. Metals such as copper conduct electricity; plastic and rubber are insulators.", "A switch closes a gap in a circuit so current can flow and a lamp can light.", "Why is copper used for electrical wires?", "It is a good conductor of electric current."],
		["Density and floating", "Density compares an object's mass with its volume. An object floats in a liquid when its average density is lower than the liquid's.", "A large ship floats because its shape encloses air and makes its average density lower than water.", "What two quantities are compared to find density?", "Mass and volume."],
		["Pressure in solids and liquids", "Pressure is force spread over an area. The same force creates greater pressure on a smaller area.", "A sharp nail enters wood because its small tip concentrates the pushing force.", "Why does a sharp knife cut more easily than a blunt one?", "Its thinner edge applies the force over a smaller area, creating greater pressure."],
		["Simple machines and mechanical advantage", "Simple machines help us apply forces more conveniently. A longer lever arm can reduce the effort needed to turn a load.", "A long spanner makes a tight nut easier to turn than a short one.", "How can a longer spanner help loosen a tight nut?", "It provides a longer turning distance, so less effort is needed."],
		["Electrical current and safety", "Electric current flows only through a closed conducting path. Fuses and circuit breakers help stop dangerous currents.", "A fuse breaks the circuit if excessive current flows.", "What does a fuse do when too much current flows?", "It melts and breaks the circuit to help prevent danger."],
		["Heat transfer", "Heat moves by conduction, convection and radiation. Conduction transfers heat through direct contact, especially in solids.", "A metal spoon warms when left in hot soup because heat is conducted through the metal.", "Which method transfers heat through a metal spoon?", "Conduction."],
		["Sound, pitch and loudness", "Sound is made by vibrating objects. Faster vibrations produce a higher pitch; larger vibrations usually produce a louder sound.", "A tightly stretched string vibrates faster and can produce a higher note.", "What happens to pitch when vibrations become faster?", "The pitch becomes higher."],
		["Magnetism and magnetic materials", "Magnets attract materials such as iron and steel. Like poles repel and unlike poles attract.", "A north pole repels another north pole but attracts a south pole.", "What happens when two north poles are brought together?", "They repel each other."],
		["Energy changes and conservation", "Energy changes from one form to another, but it is not created or destroyed. Some energy may spread to the surroundings as heat or sound.", "An electric lamp changes electrical energy mainly into light and heat.", "What energy change happens in an electric lamp?", "Electrical energy changes into light and heat."],
		["Work and power calculations", "Work is force multiplied by distance moved in the direction of the force. Power is work done divided by time.", "Doing 60 J of work in 3 seconds gives power of 60 ÷ 3 = 20 W.", "A machine does 100 J of work in 5 seconds. Find its power.", "Power = work ÷ time = 100 ÷ 5 = 20 W."]
	],
	Chemistry: [
		["Materials and particle model", "Solids keep their shape, liquids flow but keep volume, and gases spread to fill a container. Heating can change a substance's state.", "Ice melts to liquid water; further heating can turn water into water vapour.", "Name the change from liquid to gas.", "Evaporation or boiling (vaporisation)."],
		["Elements, compounds and mixtures", "An element contains one kind of atom. A compound has elements chemically joined in fixed proportions; a mixture contains substances physically combined.", "Air is a mixture of gases; pure water is a compound of hydrogen and oxygen.", "Classify air and explain your choice.", "A mixture, because its gases are physically combined and can vary in proportion."],
		["Separation techniques", "Choose separation by property: filtration separates insoluble solids, evaporation recovers dissolved solids, and a magnet attracts magnetic materials.", "Filter muddy water to retain soil; the water passes through the filter.", "How would you obtain salt from salt water?", "Evaporate the water so salt remains."],
		["Acids, bases and indicators", "Acids and bases have different properties. Indicators such as litmus change colour; neutralisation occurs when an acid reacts with a base.", "Blue litmus turns red in acid; red litmus turns blue in an alkali.", "What colour does blue litmus become in acid?", "Red."],
		["Air, water and combustion", "Air contains mostly nitrogen and oxygen. Oxygen supports combustion; clean water is essential and can be treated by settling, filtration and boiling.", "A fire needs fuel, oxygen and heat; removing one can put it out.", "Name the three conditions needed for combustion.", "Fuel, oxygen and heat."],
		["Metals, non-metals and corrosion", "Metals are generally good conductors and can be shaped. Iron rusts when oxygen and water are present; paint can protect it.", "Painting an iron gate keeps air and water away from the iron surface.", "State two conditions needed for iron to rust.", "Oxygen and water."],
		["Atoms and molecules", "Matter is made of tiny particles. Atoms are the basic particles of elements, and molecules contain two or more atoms joined together.", "An oxygen molecule contains two oxygen atoms joined together.", "What is a molecule?", "A particle made of two or more atoms chemically joined."],
		["Physical and chemical changes", "A physical change does not make a new substance. A chemical change produces one or more new substances.", "Ice melting is physical because it is still water; burning paper is chemical because new substances form.", "Is melting ice a physical or chemical change?", "A physical change; the substance remains water."],
		["Solutions and solubility", "A solution forms when a solute dissolves in a solvent. Solubility describes how much solute can dissolve under given conditions.", "Sugar is the solute and water is the solvent in sweetened water.", "In salt water, which substance is the solvent?", "Water is the solvent."],
		["Methods of separating mixtures", "Different separation methods use different properties. Distillation separates liquids by boiling point, while sieving separates solids by particle size.", "Sieving removes large stones from smaller grains.", "Which method separates solids of different sizes?", "Sieving."],
		["The water cycle", "Water evaporates, cools and condenses into clouds, then falls as precipitation and flows or soaks into the ground.", "Water vapour cools in the air and condenses into tiny droplets in clouds.", "What change of state forms clouds from water vapour?", "Condensation."],
		["Fuels and energy", "Fuels release energy during combustion. Use fuels carefully because burning can produce heat, smoke and gases.", "Cooking gas releases heat when it burns in a properly used cooker.", "What useful form of energy is released when a fuel burns?", "Heat energy."],
		["Fertilizers and plant nutrients", "Plants need mineral nutrients for healthy growth. Fertilizers add nutrients to soil, but excessive use can harm soil and water.", "A farmer applies the recommended amount of fertilizer to support crop growth.", "Why should fertilizer be used in the recommended amount?", "Too much can damage plants and pollute soil or water."],
		["Chemistry in everyday life", "Chemistry helps explain materials used in homes, farming, health and industry. Read product labels and follow safety directions.", "Soap helps remove grease because it allows oily dirt to mix with water and be rinsed away.", "Why should household chemical labels be read before use?", "To use the product safely and follow its instructions."],
		["Acids, bases and neutralisation", "An acid reacts with a base in neutralisation to form salt and water. Indicators help identify acidic or alkaline substances.", "An antacid is a mild base that can neutralise some excess stomach acid when used as directed.", "What are the products of acid-base neutralisation?", "Salt and water."]
	],
	"Basic Science": [
		["Living things and classification", "Living things carry out life processes such as nutrition, respiration, growth, excretion, movement and reproduction.", "A plant grows and respires even though it does not move from place to place.", "Name two life processes.", "Any two: nutrition, respiration, growth, excretion, movement or reproduction."],
		["Human health and disease", "Prevent disease with sanitation, safe water, vaccination where available, handwashing and appropriate medical care.", "Removing stagnant water reduces mosquito breeding sites and helps control malaria.", "Give one way to reduce malaria transmission.", "Use an insecticide-treated net or remove mosquito breeding sites."],
		["Nutrition and digestion", "The digestive system breaks food into absorbable substances. A balanced diet supplies nutrients, water and fibre for health.", "Chewing breaks food into smaller pieces; saliva begins digestion of starch.", "What is one function of saliva?", "It moistens food and begins starch digestion."],
		["Ecosystems and conservation", "Organisms interact with one another and their environment. Conservation protects resources and habitats for future generations.", "Planting trees can reduce soil erosion and provide habitats.", "Give one benefit of protecting forests.", "It protects habitats, biodiversity, soil and other useful resources."],
		["Energy and the environment", "Renewable sources such as sunlight and wind are replenished naturally. Saving energy reduces waste and pollution.", "Solar panels convert sunlight into electrical energy.", "Name one renewable energy source.", "Sunlight, wind, flowing water or geothermal energy."],
		["Safety, technology and the human body", "Use protective equipment, follow instructions and report hazards. Body systems work together to maintain health.", "A helmet reduces risk of head injury when cycling.", "Why should safety instructions be followed in a laboratory?", "To prevent injury, damage and unsafe exposure."],
		["Air pollution and climate", "Smoke and harmful gases pollute air and can affect health. Climate describes usual weather patterns over a long period.", "Planting trees and reducing open burning can help improve local air quality.", "Name one source of air pollution.", "Vehicle exhaust, smoke from burning or industrial emissions."],
		["Water pollution and sanitation", "Polluted water can carry germs and harmful chemicals. Safe sanitation and proper waste disposal help protect water sources.", "Keeping rubbish and sewage out of streams helps reduce water pollution.", "Give one way to protect a stream from pollution.", "Dispose of waste safely and keep sewage and chemicals out of the stream."],
		["The solar system", "The solar system includes the Sun and objects that orbit it, including planets and their moons.", "Earth travels around the Sun and also spins on its axis.", "What is at the centre of our solar system?", "The Sun."],
		["Weather and climate", "Weather is the condition of the atmosphere over a short time. Climate is the usual pattern of weather in a place over many years.", "A rainy afternoon is weather; the usual wet and dry seasons are part of climate.", "Is today's temperature weather or climate?", "Weather, because it describes a short-term condition."],
		["Renewable and non-renewable resources", "Renewable resources are replaced naturally in a relatively short time. Non-renewable resources are limited and take a very long time to form.", "Sunlight is renewable; crude oil is non-renewable.", "Classify sunlight as renewable or non-renewable.", "Renewable; sunlight is naturally replenished."],
		["The human reproductive system", "The reproductive system produces sex cells and enables human reproduction. Reproductive health includes accurate information, respect and appropriate care.", "In humans, the male reproductive system produces sperm cells.", "Which cells are produced by the male reproductive system?", "Sperm cells."],
		["Waste management and recycling", "Reduce, reuse and recycle materials to limit waste. Separate recyclable materials and dispose of dangerous waste safely.", "A clean plastic bottle can be collected for recycling instead of being thrown into a drain.", "Give one benefit of recycling materials.", "It reduces waste and can conserve raw materials."],
		["Science, technology and society", "Science uses evidence to explain the natural world. Technology applies knowledge and tools to solve practical problems.", "A thermometer uses scientific principles and technology to measure temperature.", "How does technology help solve everyday problems?", "It applies knowledge and tools to make tasks safer or easier."],
		["The Earth, rocks and soil erosion", "The Earth's surface includes different rocks and soils. Water and wind can wear away soil, while plant roots help hold it in place.", "Planting grass on bare ground can reduce soil being washed away by rain.", "How can plant roots help prevent soil erosion?", "They help hold the soil together."]
	],
	"Basic Technology": [
		["Technical drawing and design", "Technical drawings communicate shape and size. Use a ruler, clear lines, labels and suitable scales; plan before making an artefacts.", "A scale of 1:2 means a 10 cm object is drawn as 5 cm.", "On a 1:2 scale drawing, how long is a 12 cm object?", "12 ÷ 2 = 6 cm."],
		["Materials and workshop tools", "Select tools for their intended job and inspect them before use. Wood, metals, plastics and ceramics have different properties.", "A saw cuts wood; a file smooths an edge; a hammer drives nails.", "Which tool is appropriate for smoothing a rough metal edge?", "A file."],
		["Structures and forces", "Structures must safely carry loads. Triangles strengthen frames; compression pushes materials together and tension pulls them apart.", "A triangular roof truss helps distribute a roof's load.", "Why are triangles used in many strong frames?", "They keep their shape and help distribute loads."],
		["Energy, machines and motion", "Simple machines make work easier by changing the size or direction of a force. Examples include levers, pulleys and inclined planes.", "A ramp is an inclined plane that reduces the force needed to raise a load over a longer distance.", "Name the simple machine represented by a ramp.", "An inclined plane."],
		["Electricity and electronics", "A circuit needs a source, conducting path and load. Insulators protect users; never handle electrical equipment with wet hands.", "A battery, wires, switch and lamp form a simple circuit when connected in a closed loop.", "What happens when a circuit switch is open?", "The circuit is broken and current does not flow."],
		["Safety and maintenance", "Wear suitable protective equipment, keep a tidy workshop and use tools as instructed. Regular maintenance prevents avoidable failure.", "Unplug equipment before cleaning and tell a teacher about damaged insulation.", "State two safe workshop practices.", "Wear protective equipment and keep tools or walkways orderly."],
		["Engineering materials and properties", "Materials are chosen by their properties, such as strength, hardness, flexibility and resistance to water.", "Rubber is flexible and can stretch, so it is used for items such as elastic bands.", "Name one property that makes rubber useful for an elastic band.", "Flexibility; it can stretch and return towards its original shape."],
		["Workshop measuring and marking-out", "Accurate measuring and marking help materials fit before cutting or joining. Use the correct tool and check measurements twice.", "Use a ruler to mark a 10 cm line before cutting a piece of card.", "Why mark a material before cutting it?", "To guide the cut and help make the correct size."],
		["Woodwork and joints", "Wood can be cut, shaped and joined to make useful objects. Choose a suitable joint and use tools safely.", "A butt joint joins the end of one piece of wood to the face of another.", "What is a wood joint used for?", "To connect pieces of wood together."],
		["Metalwork and joining", "Metal can be shaped and joined by methods such as riveting, bolting or welding. Use eye protection and follow workshop rules.", "A bolt and nut can hold two metal strips together so they can be taken apart later.", "Name one method of joining metal pieces.", "Bolting, riveting or welding."],
		["Technical drawing: views and dimensioning", "Technical drawings show an object's shape and size. Clear dimensions and views help another person make the object correctly.", "A front view shows the face seen when looking straight at the front of an object.", "Why are dimensions written on a technical drawing?", "They communicate the required measurements."],
		["Levers, pulleys and gears", "Levers, pulleys and gears are simple machines that change the size or direction of a force or motion.", "A fixed pulley changes the direction in which a person pulls a load.", "What can a fixed pulley change?", "The direction of the applied force."],
		["Structures and building materials", "Buildings need stable foundations and materials suited to their loads and environment.", "A strong foundation spreads a building's load into the ground.", "Why does a building need a foundation?", "To support its load and help keep it stable."],
		["Communication and information technology", "Communication technology helps people send and receive information. Use devices responsibly and protect personal information.", "A mobile phone can send a message to another person over a communication network.", "Give one responsible way to use communication technology.", "Protect private information and communicate respectfully."],
		["Agricultural tools and simple machines", "Farm tools help people prepare soil, plant crops and harvest. Choose each tool for its purpose and keep it in good condition.", "A hoe can loosen soil and remove weeds around crops.", "Name a tool used to loosen soil.", "A hoe."]
	],
	"Business Studies": [
		["Entrepreneurship and business units", "An entrepreneur identifies a need, organises resources and accepts business risk. Businesses may be sole proprietorships, partnerships or companies.", "A student who makes and sells reusable shopping bags is meeting a customer need.", "Name one quality of a responsible entrepreneur.", "Examples: creativity, honesty, persistence or willingness to plan and take calculated risks."],
		["Trade and distribution", "Trade is the buying and selling of goods and services. Wholesalers buy in bulk; retailers sell smaller quantities to final consumers.", "A retailer buys cartons from a wholesaler and sells individual items to households.", "Who usually sells goods directly to consumers?", "A retailer."],
		["Office practice and communication", "Offices organise information and communication. Clear letters include an address, date, greeting, message and appropriate closing.", "An invoice lists goods supplied, prices and the amount payable.", "What information does an invoice commonly show?", "Items supplied, quantities, prices and the total amount due."],
		["Bookkeeping and source documents", "Keep accurate records of transactions. Receipts show payment; invoices request payment; cash books record cash received and paid.", "If sales are ₦8,000 and expenses are ₦3,000, profit is ₦5,000.", "Calculate profit from revenue of ₦12,500 and expenses of ₦7,200.", "₦12,500 − ₦7,200 = ₦5,300."],
		["Money, banking and budgeting", "A budget plans income and expenditure. Banks provide services such as saving and payments; protect personal identification numbers.", "If monthly income is ₦20,000 and expenses are ₦16,000, the balance is ₦4,000.", "Why should a person prepare a budget?", "To plan spending, meet needs and avoid spending more than available income."],
		["Consumer rights and advertising", "Consumers should receive safe goods, honest information and fair treatment. Check claims, labels and expiry dates before buying.", "Compare the unit prices and ingredients of two products rather than choosing by advertisement alone.", "Name one detail to check before buying packaged food.", "Expiry date, ingredients, quantity, safety information or price."],
		["Needs, wants and choice", "Needs are essentials for living, while wants are things people would like to have. Limited money means choices must be made.", "Food is a need; an extra fashionable accessory may be a want.", "Is clean drinking water a need or a want?", "A need, because it is essential for health and life."],
		["Forms of business ownership", "A sole trader owns a business alone. A partnership is owned by two or more partners who agree to run it together.", "Two friends who agree to own and manage a shop together form a partnership.", "What is a business owned by one person commonly called?", "A sole proprietorship or sole trader business."],
		["Production and factors of production", "Production creates goods or services. Land, labour, capital and entrepreneurship are resources used in production.", "A baker uses flour, an oven, workers and planning to produce bread.", "Name one factor of production used by a baker.", "Land, labour, capital or entrepreneurship."],
		["Buying, selling and market price", "A market brings buyers and sellers together. Price is the amount paid for a good or service.", "A customer pays ₦500 for a notebook at a shop.", "Who is the person that buys goods for use?", "The buyer or consumer."],
		["Profit, loss and simple accounts", "Profit occurs when income is greater than costs. Loss occurs when costs are greater than income.", "A trader earns ₦9,000 and spends ₦7,000; the profit is ₦2,000.", "A trader spends ₦6,000 and receives ₦8,500. Find the profit.", "₦8,500 − ₦6,000 = ₦2,500 profit."],
		["Saving and financial services", "Saving means keeping some money for future needs. Banks and other authorised providers offer financial services; protect passwords and PINs.", "Saving ₦500 each week helps build money for a planned school item.", "Why is saving part of good money management?", "It helps prepare for future needs and unexpected expenses."],
		["Transport, communication and trade", "Transport moves people and goods. Communication shares information and helps businesses coordinate orders and deliveries.", "A trader uses a phone to confirm an order and a vehicle to deliver goods.", "How can communication help a trader?", "It helps share prices, orders and delivery information."],
		["Work habits and office records", "Good work habits include punctuality, honesty, care and cooperation. Clear records help an office find information and track activities.", "A dated receipt helps show when a customer paid.", "Why should a business keep receipts?", "They provide evidence of payments and support accurate records."],
		["Insurance and managing business risk", "Insurance is an agreement that may help protect against certain financial losses in return for payments called premiums.", "A shop owner may insure property against specified risks according to the policy.", "What is one purpose of insurance?", "To provide financial protection against specified risks."]
	],
	PHE: [
		["Physical fitness and exercise", "Fitness includes strength, endurance, flexibility and coordination. Warm up before vigorous activity and cool down afterwards.", "Jogging improves cardiorespiratory endurance when done safely and regularly.", "Why is a warm-up important?", "It prepares the body for activity and may reduce injury risk."],
		["Games and sports skills", "Follow rules, practise basic skills and show respect for teammates and officials. Fair play matters in every sport.", "In football, a controlled pass helps a teammate keep possession.", "Give one example of good sportsmanship.", "Respect officials, follow rules or encourage teammates."],
		["Health, nutrition and body systems", "A balanced diet, adequate sleep and regular activity support health. Carbohydrates provide energy; proteins support growth and repair.", "Beans provide protein; rice provides carbohydrate.", "Which nutrient is important for growth and repair?", "Protein."],
		["Safety, first aid and injury prevention", "Stop activity when injured, alert a responsible adult and use appropriate first aid. Do not move someone with a suspected serious spinal injury.", "For a minor sprain, rest the area and seek an adult's guidance.", "What should you do first when a classmate is seriously injured?", "Stop play, make the area safe and alert a responsible adult or emergency service."],
		["Athletics and movement", "Practise running, jumping and throwing with correct technique, safe space and gradual training.", "A runner uses a controlled start and stays in the assigned lane.", "Why should athletes warm up before a race?", "To prepare muscles and heart for effort and reduce injury risk."],
		["Personal hygiene and disease prevention", "Wash hands, use clean water, wear clean clothing and avoid sharing personal items that may spread infection.", "Wash hands with soap after using the toilet and before eating.", "Name two important handwashing times.", "Before eating and after using the toilet."],
		["Components of physical fitness", "Fitness includes strength, flexibility, endurance, speed and coordination. Different activities develop different components.", "Skipping can improve coordination and cardiorespiratory endurance.", "Which fitness component helps you continue activity without tiring quickly?", "Endurance."],
		["Basic athletics techniques", "Athletics includes running, jumping and throwing events. Practise correct technique in a safe area and follow instructions.", "A long jumper runs towards the take-off board before jumping into the landing area.", "Name one event in athletics.", "A sprint, relay, long jump, high jump or throwing event."],
		["Team games and cooperation", "Team games need communication, cooperation and respect for rules. Players should support teammates and accept officials' decisions.", "Calling for a pass helps teammates work together in football.", "Why is cooperation important in team games?", "It helps players work together towards a shared goal."],
		["Basic gymnastics and balance", "Gymnastics develops balance, flexibility and body control. Practise on a safe surface with supervision.", "A balanced stance keeps the body steady over its base of support.", "Name one ability developed through gymnastics.", "Balance, flexibility, strength or body control."],
		["Personal safety and emergencies", "Recognise hazards, move to safety and alert a trusted adult or emergency service. Do not take risks to help someone.", "If a fire alarm sounds, leave by the safe exit and follow the teacher's instructions.", "What should learners do when they hear a fire alarm at school?", "Leave calmly by the safe route and follow staff instructions."],
		["Drug use and healthy choices", "Medicines should only be used as directed by a qualified adult or health professional. Misusing drugs can harm the body and mind.", "A learner should not take another person's medicine.", "Why should you never take medicine prescribed for someone else?", "It may be unsafe or the wrong treatment for you."],
		["Posture and body care", "Good posture supports the body during sitting, standing and lifting. Use safe movement and avoid carrying excessive loads.", "Bend the knees and keep a load close to the body when lifting a light object.", "What should you bend when lifting a light object safely?", "Bend your knees and keep your back in a safe position."],
		["Recreation and leisure", "Recreation is enjoyable activity done during free time. Safe recreation supports fitness, social skills and wellbeing.", "Playing a game with friends can provide exercise and enjoyment.", "Give one benefit of safe recreation.", "It can improve fitness, wellbeing or social relationships."],
		["Healthy relationships and responsible behaviour", "Respect, communication and personal boundaries help build safe relationships. Seek help from a trusted adult when a situation feels unsafe.", "Listening respectfully helps people solve disagreements peacefully.", "Name one quality of a healthy relationship.", "Respect, honesty, kindness or good communication."]
	],
	"Nigerian History": [
		["Peoples and early societies", "Nigeria is home to many peoples, languages and traditions. Early societies developed trade, crafts, political systems and art in different regions.", "The Nok culture is known for distinctive terracotta sculptures and early ironworking.", "Name one well-known feature of Nok culture.", "Terracotta sculptures; the culture is also associated with early ironworking."],
		["Kingdoms, states and trade", "Historical states grew through farming, craft production, leadership and trade. Their influence differed across time and region.", "The Benin Kingdom became known for its skilled brass and bronze art.", "Name one artistic achievement associated with the Benin Kingdom.", "Its skilled brass and bronze works."],
		["Colonial rule and resistance", "British rule expanded through treaties, conquest and administration. Nigerians responded in varied ways, including resistance and political organisation.", "The Aba Women's protest of 1929 challenged colonial policies and taxation.", "What did the Aba Women's protest challenge?", "Colonial policies, including taxation and the treatment of women."],
		["Nationalism and independence", "Nationalist leaders and organisations campaigned for self-government. Nigeria became independent on 1 October 1960.", "Nigeria's independence date is 1 October 1960; it became a republic in 1963.", "In what year did Nigeria gain independence?", "1960."],
		["Nigeria after independence", "Nigeria's post-independence history includes civilian and military governments, the civil war and later returns to civilian rule.", "The Nigerian Civil War lasted from 1967 to 1970.", "State the years of the Nigerian Civil War.", "1967–1970."],
		["Citizenship and national development", "Citizens contribute through service, obeying laws, protecting public property and participating peacefully in community life.", "Voting peacefully and respecting other people's rights support democratic citizenship.", "Give two responsibilities of a Nigerian citizen.", "Examples: obey laws, respect others, protect public property and participate responsibly."],
		["Nigerian peoples and cultural diversity", "Nigeria has many ethnic groups, languages and cultural traditions. Diversity is part of the country's heritage.", "Different Nigerian communities have distinctive languages, foods, music and festivals.", "State one way Nigeria's peoples are culturally diverse.", "They may have different languages, customs, foods, music or festivals."],
		["Early Nigerian centres and archaeology", "Archaeology studies material evidence from the past. Finds such as tools, pottery and sculptures help historians learn about earlier societies.", "Nok terracotta figures are archaeological evidence of an early Nigerian culture.", "What can archaeological objects tell historians?", "They provide evidence about how people lived and created things in the past."],
		["Pre-colonial states and leadership", "Before colonial rule, many Nigerian societies had systems of leadership, laws, trade and community organisation.", "The Oyo Empire and the Benin Kingdom developed their own political institutions.", "Name one well-known pre-colonial Nigerian state.", "Examples include the Oyo Empire, Benin Kingdom, Kanem-Borno or Sokoto Caliphate."],
		["Trans-Saharan and coastal trade", "Trade connected communities within the region and with distant partners. Goods and ideas moved by land routes and through coastal ports.", "Caravans carried goods across the Sahara, linking West Africa with North Africa.", "What was one purpose of trade routes?", "They enabled people to exchange goods and ideas."],
		["The transatlantic slave trade", "The transatlantic slave trade forcibly took millions of Africans across the Atlantic. It caused deep harm to people and communities.", "Enslaved Africans were transported against their will to the Americas.", "How were people affected by the transatlantic slave trade?", "People were forcibly taken from their homes and suffered loss of freedom and family separation."],
		["British colonisation and administration", "British colonial rule brought foreign political control and administration to Nigerian territories. Colonial policies affected different communities.", "The 1914 amalgamation joined the Northern and Southern Protectorates under one administration.", "What happened in the 1914 amalgamation?", "The Northern and Southern Protectorates were joined under one colonial administration."],
		["Nationalist leaders and independence", "Nationalists organised and campaigned for self-government. Nigeria became independent on 1 October 1960.", "Political parties and leaders used public campaigns and negotiations to demand self-rule.", "When did Nigeria become independent?", "1 October 1960."],
		["Nigeria's government and democracy", "Nigeria has experienced different systems of government. In a democracy, citizens participate and leaders are chosen under the constitution.", "In an election, eligible voters choose candidates to represent them.", "Give one way citizens can participate peacefully in democracy.", "Vote when eligible, discuss issues peacefully or contact elected representatives."],
		["Nigeria's states and federal system", "Nigeria is a federation with federal, state and local levels of government. Each level has responsibilities set by law.", "State governments manage matters assigned to them, while local governments serve communities.", "Name one level of government in Nigeria.", "Federal, state or local government."]
	]
};

function makeTopicQuestion(stem, correct, distractors, explanation, index) {
	const options = [correct, ...new Set(distractors.filter((option) => option !== correct))].slice(0, 4);
	["This does not answer the question.", "No other option applies."].forEach((fallback) => {
		if (options.length < 4) options.push(fallback);
	});
	const answer = (index * 3) % options.length;
	[options[0], options[answer]] = [options[answer], options[0]];
	return { question: stem, options, answer, explanation };
}

function buildQuestionSet(subject, seeds) {
	const lessons = lessonContent[subject];
	const questions = [...seeds];

	for (let index = 0; questions.length < 60; index += 1) {
		const topicIndex = Math.floor(index / 10) % lessons.length;
		const variation = index % 10;
		const [topic, teaching, example, classwork, solution] = lessons[topicIndex];
		const otherLessons = lessons.filter((_, lessonIndex) => lessonIndex !== topicIndex);
		let stem;
		let correct;
		let distractors;
		let explanation;

		if ([0, 5, 9].includes(variation)) {
			stem = `${topic} — ${classwork}`;
			correct = solution;
			distractors = otherLessons.map((lesson) => lesson[4]);
			explanation = `${solution} ${teaching} Worked example: ${example}`;
		} else if ([1, 3, 6].includes(variation)) {
			stem = variation === 1
				? `Which statement best describes ${topic}?`
				: `A learner is revising ${topic}. Which statement is accurate?`;
			correct = teaching;
			distractors = otherLessons.map((lesson) => lesson[1]);
			explanation = `${teaching} Worked example: ${example}`;
		} else if ([2, 7].includes(variation)) {
			stem = `Which is a worked example of ${topic}?`;
			correct = example;
			distractors = otherLessons.map((lesson) => lesson[2]);
			explanation = `${example} ${teaching}`;
		} else {
			stem = `Which topic is described by this lesson? ${teaching}`;
			correct = topic;
			distractors = otherLessons.map((lesson) => lesson[0]);
			explanation = `${topic}: ${teaching} Worked example: ${example}`;
		}

		questions.push(makeTopicQuestion(stem, correct, distractors, explanation, index));
	}

	return questions;
}

Object.keys(questionBank).forEach((subject) => {
	questionBank[subject] = buildQuestionSet(subject, questionBank[subject]);
});

const subjectStyles = {
	Biology: ["B", "#e8f1e8", "#4e8060"], English: ["A", "#f5eee2", "#ad8145"],
	PVS: ["P", "#f4eae6", "#aa6f5c"], Mathematics: ["∑", "#e8eff4", "#5c8196"],
	Physics: ["ϟ", "#eeebf3", "#7d7296"], Chemistry: ["C", "#e9f1ef", "#57847d"],
	"Basic Science": ["S", "#edf1e4", "#75884d"], "Basic Technology": ["T", "#f1ede5", "#91764c"],
	"Business Studies": ["₦", "#e9f0e9", "#5b8064"], PHE: ["↗", "#f5ece5", "#b67b50"],
	"Nigerian History": ["N", "#f1eae5", "#9b7156"]
};

const subjects = Object.keys(questionBank);
const subjectList = document.querySelector("#subject-list");
const subjectSelect = document.querySelector("#subject-select");
const answerList = document.querySelector("#answer-list");
const checkButton = document.querySelector("#check-button");
const nextButton = document.querySelector("#next-button");
const feedback = document.querySelector("#feedback");
const mistakeReview = document.querySelector("#mistake-review");
const mistakeList = document.querySelector("#mistake-list");

let activeSubject = subjects[0];
let activeYear = "2026";
let setSize = 60;
let timerSeconds = 1800;
let remainingSeconds = timerSeconds;
let timerId = null;
let sessionQuestions = [];
let questionIndex = 0;
let selectedAnswer = null;
let hasAnswered = false;
let sessionCorrect = 0;
let sessionMistakes = [];
let totalAnswered = 0;
let totalCorrect = 0;
let deferredInstallPrompt = null;

function getSavedProgress() {
	try {
		const saved = JSON.parse(localStorage.getItem("david-bright-path-progress") || "{}");
		totalAnswered = Number(saved.totalAnswered) || 0;
		totalCorrect = Number(saved.totalCorrect) || 0;
	} catch {
		totalAnswered = 0;
		totalCorrect = 0;
	}
}

function saveProgress() {
	try {
		localStorage.setItem("david-bright-path-progress", JSON.stringify({ totalAnswered, totalCorrect }));
	} catch {
		// Progress is optional when browser storage is unavailable.
	}
}

function getBestScoreKey() {
	return `david-bright-path-best-${activeSubject}-${activeYear}-${setSize}`;
}

function getBestScore() {
	try {
		return Number(localStorage.getItem(getBestScoreKey())) || 0;
	} catch {
		return 0;
	}
}

function saveBestScore() {
	try {
		const previous = getBestScore();
		if (sessionCorrect > previous) {
			localStorage.setItem(getBestScoreKey(), String(sessionCorrect));
		}
	} catch {
		// Best scores are optional when browser storage is unavailable.
	}
}

function getYearQuestions(subject, year = activeYear, size = setSize) {
	const source = questionBank[subject];
	const rotation = (Number(year) - 2022) * 7;
	const rotated = source.map((_, index) => source[(index + rotation) % source.length]);
	return rotated.slice(0, size);
}

function stopTimer() {
	if (timerId !== null) {
		clearInterval(timerId);
		timerId = null;
	}
}

function formatTime(seconds) {
	const minutes = Math.floor(seconds / 60);
	const secs = seconds % 60;
	return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function updateTimerDisplay() {
	const timer = document.querySelector("#exam-timer");
	timer.textContent = formatTime(remainingSeconds);
	timer.classList.toggle("warning", remainingSeconds > 0 && remainingSeconds <= 300);
}

function finishForTime() {
	stopTimer();
	const answerListElement = document.querySelector("#answer-list");
	answerListElement.innerHTML = "";
	document.querySelector("#question-text").textContent = `Time is up. You answered ${sessionCorrect} of ${questionIndex + (hasAnswered ? 1 : 0)} attempted questions correctly.`;
	document.querySelector("#question-number").textContent = "TIME COMPLETE";
	document.querySelector("#question-progress").style.width = "100%";
	document.querySelector("#session-score").textContent = `${sessionCorrect} / ${questionIndex + (hasAnswered ? 1 : 0)}`;
	checkButton.hidden = true;
	nextButton.hidden = true;
	saveBestScore();
	saveProgress();
	showMistakeReview();
}

function startTimer() {
	stopTimer();
	remainingSeconds = timerSeconds;
	const timer = document.querySelector("#exam-timer");
	timer.hidden = timerSeconds === 0;
	updateTimerDisplay();
	if (timerSeconds === 0) return;
	timerId = setInterval(() => {
		remainingSeconds -= 1;
		updateTimerDisplay();
		if (remainingSeconds <= 0) finishForTime();
	}, 1000);
}

function renderSubjectNavigation() {
	subjectList.innerHTML = "";
	subjectSelect.innerHTML = "";
	document.querySelector("#subject-count").textContent = subjects.length;
	document.querySelector("#subject-total").textContent = subjects.length;

	subjects.forEach((subject) => {
		const [glyph, background, color] = subjectStyles[subject];
		const link = document.createElement("button");
		link.type = "button";
		link.className = `subject-link${subject === activeSubject ? " selected" : ""}`;
		link.setAttribute("aria-current", subject === activeSubject ? "true" : "false");
		link.innerHTML = `<span class="subject-glyph" style="--glyph-bg:${background};--glyph-color:${color}" aria-hidden="true">${glyph}</span><span>${subject}</span>`;
		link.addEventListener("click", () => setSubject(subject));
		subjectList.append(link);

		const option = document.createElement("option");
		option.value = subject;
		option.textContent = subject;
		subjectSelect.append(option);
	});
	subjectSelect.value = activeSubject;
}

const subjectLearningGuides = {
	Biology: {
		simple: "Biology is the study of living things and how their parts help them live.",
		method: "Name the living thing or body part, identify what it does, then connect its job to the question.",
		check: "Make sure you named the right organism, body part or life process and explained its role."
	},
	English: {
		simple: "English questions ask you to notice how words and sentences work, or what a passage means.",
		method: "Read the whole sentence, find the word or idea the question points to, apply the grammar or meaning rule, and reread your answer in the sentence.",
		check: "Read your answer with the original sentence. Check that it makes sense and answers exactly what was asked."
	},
	PVS: {
		simple: "PVS is about using food, clothing, money and home skills safely in everyday life.",
		method: "Identify the everyday need, choose the suitable food, material or action, and explain how it helps or keeps people safe.",
		check: "Check that your choice suits the need and is safe, practical and sensible."
	},
	Mathematics: {
		simple: "Mathematics becomes easier when you identify what is known, choose the right rule and show each calculation.",
		method: "Write down what you know and what you need to find. Choose the matching rule, do one calculation at a time, keep the units, then check the result.",
		check: "Repeat the calculation or substitute your answer back into the question. Check the units and whether the answer is sensible."
	},
	Physics: {
		simple: "Physics explains how matter, energy, forces and the world around us behave.",
		method: "Identify the object or event, pick the science rule that explains it, and show how the rule leads to the result. For a calculation, write the values and units first.",
		check: "Check that your explanation matches the event. For a number answer, check the calculation and include the correct unit."
	},
	Chemistry: {
		simple: "Chemistry is about what materials are made of, how they behave and how they can change.",
		method: "Notice the material and its properties, choose the definition or process that matches those clues, then explain why it fits.",
		check: "Check that the properties you named really support your classification or explanation."
	},
	"Basic Science": {
		simple: "Basic Science helps explain living things, health, energy, the environment and everyday observations.",
		method: "Identify what the question is about, recall the relevant science fact, and connect cause and effect in a clear sentence.",
		check: "Check that your fact is accurate and that it answers the question rather than just mentioning the topic."
	},
	"Basic Technology": {
		simple: "Basic Technology is about choosing, drawing, making and safely using tools, materials and systems.",
		method: "Identify the job or problem, choose the tool, material or design feature that suits it, and explain how it works safely.",
		check: "Check that your choice can do the job and that your method follows the safety rule."
	},
	"Business Studies": {
		simple: "Business Studies explains how people buy, sell, organise work and keep track of money.",
		method: "Identify the person, document or money movement in the question. Use the correct business term, and show each step if money must be calculated.",
		check: "Check that you used the right business term and that any money calculation uses the correct amounts."
	},
	PHE: {
		simple: "PHE is about movement, fitness, games and looking after the body safely.",
		method: "Identify the activity or health situation, choose the skill or safety action that fits, and explain what it helps the body or player do.",
		check: "Check that your answer is safe, suitable for the activity and follows the rules."
	},
	"Nigerian History": {
		simple: "History helps us understand people and events in the past, and how they changed life over time.",
		method: "Identify the person, place or period. Put events in their correct time order and use a historical fact to support your answer.",
		check: "Check names, dates and event order. Make sure your evidence supports the point you made."
	}
};

function getExampleSteps(subject, title, teaching, example, guide) {
	const sequence = example.split(/;\s*/).map((step) => step.trim()).filter(Boolean);
	if (sequence.length > 1) {
		return [
			`Start with the example: ${sequence[0]}`,
			...sequence.slice(1).map((step) => `Do the next part: ${step}`),
			`Check it using this ${subject} method: ${guide.check}`
		];
	}

	const causeAndEffect = example.match(/^(.+?)\s+because\s+(.+)$/i);
	if (causeAndEffect) {
		return [
			`Notice the result or claim: ${causeAndEffect[1]}.`,
			`Find the reason: ${causeAndEffect[2]}`,
			`Connect it to ${title}: ${teaching}`,
			`So the example makes sense because the reason supports the result.`
		];
	}

	return [
		`Read the example carefully: ${example}`,
		`Recall the main idea: ${teaching}`,
		`Use the ${subject} method: ${guide.method}`,
		`State the conclusion in your own words, keeping the example's key fact: ${example}`
	];
}

function getSolutionSteps(subject, title, teaching, classwork, solution, guide) {
	const reasoningSteps = solution.split(/;\s*/).map((step) => step.trim()).filter(Boolean);
	const calculationSubjects = ["Mathematics", "Physics", "Business Studies", "PVS"];
	if (reasoningSteps.length === 1 && calculationSubjects.includes(subject) && /\d/.test(solution)) {
		const equation = solution.replace(/[.!?]$/, "").split(/\s+=\s+/);
		if (equation.length > 2) {
			reasoningSteps.splice(
				0,
				1,
				`Start with the relationship: ${equation[0]} = ${equation[1]}`,
				`Put in the numbers: ${equation[1]} = ${equation[2]}`,
				`Finish the calculation: ${equation.slice(2).join(" = ")}`
			);
		} else if (equation.length === 2) {
			reasoningSteps.splice(
				0,
				1,
				`Set up the calculation: ${equation[0]}`,
				`Work it out: ${equation[0]} = ${equation[1]}`
			);
		}
	}
	return [
		`Read what the question asks: ${classwork}`,
		`Recall the topic, ${title}: ${teaching}`,
		`Choose how to solve it: ${guide.method}`,
		...reasoningSteps.map((step, index) => `${reasoningSteps.length > 1 ? `Work step ${index + 1}: ` : "Apply the idea: "}${step}`),
		`Check your answer: ${guide.check}`
	];
}

const dictionaryEntries = Object.entries(lessonContent).flatMap(([subject, lessons]) =>
	lessons.map(([title, teaching, example]) => ({
		subject,
		title,
		teaching,
		example,
		searchText: `${title} ${teaching} ${example}`.toLocaleLowerCase()
	}))
);

function renderDictionaryResults(query, container, limit = 6) {
	container.replaceChildren();
	const normalizedQuery = query.trim().toLocaleLowerCase();
	if (!normalizedQuery) {
		container.textContent = "Type a word or topic to search lesson meanings from every subject.";
		return;
	}

	if (normalizedQuery.length < 2) {
		container.textContent = "Online dictionary lookup also works for one-letter words.";
		return;
	}

	const matches = dictionaryEntries
		.filter((entry) => entry.searchText.includes(normalizedQuery))
		.sort((first, second) => {
			const score = (entry) => entry.title.toLocaleLowerCase() === normalizedQuery
				? 3
				: entry.title.toLocaleLowerCase().includes(normalizedQuery) ? 2 : 1;
			return score(second) - score(first);
		});

	if (!matches.length) {
		container.textContent = `No lesson meaning found for “${query.trim()}”. Try another spelling or search a topic name.`;
		return;
	}

	const visibleMatches = matches.slice(0, limit);
	visibleMatches.forEach((entry) => {
		const result = document.createElement("article");
		result.className = "dictionary-result";
		const title = document.createElement("strong");
		title.textContent = `${entry.subject} · ${entry.title}`;
		const definition = document.createElement("p");
		definition.textContent = entry.teaching;
		const example = document.createElement("small");
		example.textContent = `Example: ${entry.example}`;
		result.append(title, definition, example);
		container.append(result);
	});

	if (matches.length > visibleMatches.length) {
		const more = document.createElement("p");
		more.className = "dictionary-more";
		more.textContent = `Showing ${visibleMatches.length} of ${matches.length} matching lesson meanings. Add more letters to narrow your search.`;
		container.append(more);
	}
}

function addDictionaryStatus(container, message, className = "dictionary-status") {
	const status = document.createElement("p");
	status.className = className;
	status.textContent = message;
	container.append(status);
}

async function fetchDictionaryMeaning(query, container, limit, signal, isCurrentRequest) {
	try {
		const response = await fetch(
			`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(query)}`,
			{ signal }
		);
		if (!isCurrentRequest()) return;
		if (response.status === 404) {
			addDictionaryStatus(container, `No online English definition found for “${query}”. Check the spelling or try another word.`);
			return;
		}
		if (!response.ok) {
			addDictionaryStatus(container, "The online dictionary could not complete this search. Lesson matches are still shown.");
			return;
		}

		const entries = await response.json();
		if (!isCurrentRequest()) return;
		const definitions = Array.isArray(entries)
			? entries.flatMap((entry) => Array.isArray(entry.meanings)
				? entry.meanings.flatMap((meaning) => Array.isArray(meaning.definitions)
					? meaning.definitions
						.filter((definition) => typeof definition.definition === "string")
						.map((definition) => ({
							partOfSpeech: meaning.partOfSpeech || "Meaning",
							definition: definition.definition,
							example: definition.example || ""
						}))
					: [])
				: [])
			: [];

		if (!definitions.length) {
			addDictionaryStatus(container, `No definition was provided for “${query}”. Try a different spelling.`);
			return;
		}

		const result = document.createElement("article");
		result.className = "dictionary-result online-dictionary-result";
		const title = document.createElement("strong");
		const sourceEntry = Array.isArray(entries) && entries[0] ? entries[0] : null;
		const returnedWord = sourceEntry && typeof sourceEntry.word === "string"
			? sourceEntry.word
			: query;
		const phonetic = sourceEntry && typeof sourceEntry.phonetic === "string"
			? ` · ${sourceEntry.phonetic}`
			: "";
		title.textContent = `English dictionary · ${returnedWord}${phonetic}`;
		result.append(title);

		const visualDefinitions = [];
		definitions.slice(0, limit).forEach((item, index) => {
			const definition = document.createElement("p");
			definition.textContent = `${index + 1}. (${item.partOfSpeech}) ${item.definition}`;
			result.append(definition);
			if (item.example) {
				const example = document.createElement("small");
				example.textContent = `Example: ${item.example}`;
				result.append(example);
			}
			if (visualDefinitions.length < 2) visualDefinitions.push(item);
		});

		const diagramHeading = document.createElement("p");
		diagramHeading.className = "dictionary-diagram-heading";
		diagramHeading.textContent = "Meaning picture";
		result.append(diagramHeading);
		const diagramContainer = document.createElement("div");
		diagramContainer.className = "dictionary-diagrams";
		visualDefinitions.forEach((item) => {
			const points = [returnedWord, item.definition];
			if (item.example) points.push(item.example);
			diagramContainer.append(createDiagram("Word → meaning → example", points.slice(0, 3)));
		});
		result.append(diagramContainer);

		const sourceUrl = sourceEntry && Array.isArray(sourceEntry.sourceUrls)
			? sourceEntry.sourceUrls.find((url) => typeof url === "string" && url.startsWith("https://"))
			: null;
		const license = sourceEntry && sourceEntry.license;
		if (sourceUrl || (license && typeof license.url === "string" && license.url.startsWith("https://"))) {
			const attribution = document.createElement("small");
			attribution.append(document.createTextNode("Source: "));
			if (sourceUrl) {
				const sourceLink = document.createElement("a");
				sourceLink.href = sourceUrl;
				sourceLink.target = "_blank";
				sourceLink.rel = "noopener noreferrer";
				sourceLink.textContent = "dictionary entry";
				attribution.append(sourceLink);
			}
			if (license && typeof license.url === "string" && license.url.startsWith("https://")) {
				attribution.append(document.createTextNode(sourceUrl ? " · Licence: " : "Licence: "));
				const licenseLink = document.createElement("a");
				licenseLink.href = license.url;
				licenseLink.target = "_blank";
				licenseLink.rel = "noopener noreferrer";
				licenseLink.textContent = typeof license.name === "string" ? license.name : "licence details";
				attribution.append(licenseLink);
			}
			result.append(attribution);
		}
		container.append(result);
	} catch (error) {
		if (error.name === "AbortError" || !isCurrentRequest()) return;
		console.error("Online dictionary lookup failed.", error);
		addDictionaryStatus(container, "The online dictionary is unavailable. Check your internet connection and try again. Lesson matches are still shown.");
	}
}

function attachDictionarySearch(input, container, limit) {
	let debounceId = null;
	let controller = null;
	let requestVersion = 0;

	input.addEventListener("input", () => {
		requestVersion += 1;
		const currentVersion = requestVersion;
		clearTimeout(debounceId);
		if (controller) controller.abort();
		controller = null;

		const query = input.value.trim();
		renderDictionaryResults(query, container, limit);
		if (!query || query.length > 80) return;

		debounceId = setTimeout(() => {
			controller = new AbortController();
			fetchDictionaryMeaning(
				query,
				container,
				limit,
				controller.signal,
				() => requestVersion === currentVersion
			);
		}, 350);
	});
}

function getDiagramPoints(text) {
	return text
		.split(/;\s*|(?<=[.!?])\s+/)
		.map((point) => point.trim())
		.filter(Boolean);
}

function createDiagram(caption, points) {
	const figure = document.createElement("figure");
	figure.className = "lesson-diagram";
	figure.setAttribute("role", "img");
	figure.setAttribute("aria-label", `${caption}: ${points.join(" then ")}`);
	const title = document.createElement("figcaption");
	title.textContent = caption;
	const flow = document.createElement("div");
	flow.className = "diagram-flow";
	points.forEach((point, index) => {
		const node = document.createElement("span");
		node.className = index === 0 ? "diagram-node diagram-start" : "diagram-node";
		node.textContent = point;
		flow.append(node);
		if (index < points.length - 1) {
			const arrow = document.createElement("span");
			arrow.className = "diagram-arrow";
			arrow.setAttribute("aria-hidden", "true");
			arrow.textContent = "→";
			flow.append(arrow);
		}
	});
	figure.append(title, flow);
	return figure;
}

function createLessonDiagrams(title, teaching, example) {
	const teachingPoints = getDiagramPoints(teaching);
	const examplePoints = getDiagramPoints(example);
	const firstDiagram = [title, ...teachingPoints].slice(0, 3);
	const secondDiagram = (teachingPoints.length > 1 ? teachingPoints : [teaching, example]).slice(0, 3);
	const thirdDiagram = [...examplePoints, title].slice(0, 3);
	return [
		createDiagram("Topic map", firstDiagram),
		createDiagram("Key ideas at a glance", secondDiagram),
		createDiagram("Worked example flow", thirdDiagram)
	];
}

function createDictionaryLookup(topicIndex) {
	const lookup = document.createElement("section");
	lookup.className = "lesson-word-lookup";
	const label = document.createElement("label");
	label.className = "lesson-word-label";
	const input = document.createElement("input");
	input.type = "search";
	input.placeholder = "Look up any English word";
	input.autocomplete = "off";
	input.setAttribute("aria-label", `Search dictionary meanings from any subject while studying topic ${topicIndex + 1}`);
	const results = document.createElement("div");
	results.className = "lesson-word-results";
	results.setAttribute("aria-live", "polite");
	label.append(input);
	lookup.append(label, results);
	attachDictionarySearch(input, results, 3);
	return lookup;
}

function renderLessons() {
	const lessonList = document.querySelector("#lesson-list");
	lessonList.innerHTML = "";
	document.querySelector("#lesson-subject-label").textContent = activeSubject;
	const searchTerm = document.querySelector("#topic-search").value.trim().toLocaleLowerCase();
	const matchingLessons = lessonContent[activeSubject]
		.map((lesson, index) => ({ lesson, index }))
		.filter(({ lesson }) => lesson.join(" ").toLocaleLowerCase().includes(searchTerm));
	document.querySelector("#topic-search-status").textContent = searchTerm
		? `${matchingLessons.length} topic${matchingLessons.length === 1 ? "" : "s"} found in ${activeSubject}.`
		: `${lessonContent[activeSubject].length} topics in ${activeSubject}.`;
	document.querySelector("#clear-topic-search").hidden = !searchTerm;

	matchingLessons.forEach(({ lesson: [title, teaching, example, classwork, solution], index }) => {
		const guide = subjectLearningGuides[activeSubject];
		const features = getDiagramPoints(teaching);
		const lesson = document.createElement("article");
		lesson.className = "lesson-card";
		lesson.dataset.searchText = [title, teaching, example, classwork].join(" ").toLocaleLowerCase();

		const heading = document.createElement("h3");
		heading.textContent = `${String(index + 1).padStart(2, "0")} · ${title}`;

		const teachingLabel = document.createElement("span");
		teachingLabel.className = "lesson-label";
		teachingLabel.textContent = "LESSON";
		const teachingText = document.createElement("p");
		teachingText.className = "lesson-copy";
		teachingText.textContent = teaching;

		const detailBox = document.createElement("details");
		detailBox.className = "lesson-detail";
		const detailSummary = document.createElement("summary");
		detailSummary.textContent = "Open complete topic guide";
		const definitionHeading = document.createElement("h4");
		definitionHeading.textContent = "Definition";
		const definitionText = document.createElement("p");
		definitionText.textContent = teaching;
		const explanationHeading = document.createElement("h4");
		explanationHeading.textContent = "Further explanation";
		const explanationText = document.createElement("p");
		explanationText.textContent = `${guide.simple} ${example}`;
		const featureHeading = document.createElement("h4");
		featureHeading.textContent = "Characteristics or features";
		const featureList = document.createElement("ol");
		features.forEach((feature, featureIndex) => {
			const item = document.createElement("li");
			const label = document.createElement("strong");
			label.textContent = `Feature ${featureIndex + 1}: `;
			const meaning = document.createElement("span");
			meaning.textContent = feature;
			item.append(label, meaning);
			featureList.append(item);
		});
		const featureDefinitionHeading = document.createElement("h4");
		featureDefinitionHeading.textContent = "Definition of characteristics or features";
		const featureDefinition = document.createElement("p");
		featureDefinition.textContent = "A characteristic is a quality or key point that helps describe a topic. For this lesson, each feature above is defined by the fact that follows its label.";
		const importanceHeading = document.createElement("h4");
		importanceHeading.textContent = "Importance";
		const importanceText = document.createElement("p");
		importanceText.textContent = `Understanding ${title} helps you explain the idea and connect it to real examples, such as: ${example}`;
		const importanceDefinitionHeading = document.createElement("h4");
		importanceDefinitionHeading.textContent = "Definition of importance";
		const importanceDefinition = document.createElement("p");
		importanceDefinition.textContent = "Importance is the value of knowing or using an idea: what it helps us understand, decide or do.";
		const historyHeading = document.createElement("h4");
		historyHeading.textContent = "History and things to take note of";
		const historyText = document.createElement("p");
		historyText.textContent = activeSubject === "Nigerian History"
			? `Historical context: ${teaching} Keep this example in mind: ${example}`
			: `Background: ${example} Things to note: this example gives context for the topic. Record dates, people or discoveries only when they are confirmed by your teacher or textbook.`;
		const simpleHeading = document.createElement("h4");
		simpleHeading.textContent = "Simple terms and topic summary";
		const simpleText = document.createElement("p");
		simpleText.textContent = `In simple words: ${guide.simple} Summary: ${teaching}`;
		const memoryHeading = document.createElement("h4");
		memoryHeading.textContent = "A hint to help this topic stick";
		const memoryText = document.createElement("p");
		memoryText.textContent = `Picture this example: ${example} Then explain ${title} in your own words and redraw one of the diagrams from memory. Review it tomorrow and again next week.`;
		const diagramHeading = document.createElement("h4");
		diagramHeading.textContent = "Topic diagrams";
		const diagramIntro = document.createElement("p");
		diagramIntro.textContent = "Use these three visual guides to connect the topic, its key ideas and an example.";
		const diagramList = document.createElement("div");
		diagramList.className = "lesson-diagrams";
		createLessonDiagrams(title, teaching, example).forEach((diagram) => diagramList.append(diagram));
		const exampleHeading = document.createElement("h4");
		exampleHeading.textContent = "Worked example, one step at a time";
		const exampleSteps = document.createElement("ol");
		getExampleSteps(activeSubject, title, teaching, example, guide).forEach((step) => {
			const item = document.createElement("li");
			item.textContent = step;
			exampleSteps.append(item);
		});
		const methodHeading = document.createElement("h4");
		methodHeading.textContent = "A method you can use on similar questions";
		const methodText = document.createElement("p");
		methodText.textContent = guide.method;
		detailBox.append(
			detailSummary,
			definitionHeading, definitionText,
			explanationHeading, explanationText,
			featureHeading, featureList, featureDefinitionHeading, featureDefinition,
			importanceHeading, importanceText,
			importanceDefinitionHeading, importanceDefinition,
			historyHeading, historyText,
			simpleHeading, simpleText,
			memoryHeading, memoryText,
			diagramHeading, diagramIntro, diagramList,
			exampleHeading, exampleSteps,
			methodHeading, methodText
		);

		const exampleBox = document.createElement("div");
		exampleBox.className = "worked-example";
		const exampleLabel = document.createElement("strong");
		exampleLabel.textContent = "Worked example";
		const exampleText = document.createElement("p");
		exampleText.textContent = example;
		exampleBox.append(exampleLabel, exampleText);

		const classworkDetails = document.createElement("details");
		classworkDetails.className = "classwork";
		const summary = document.createElement("summary");
		summary.textContent = "Try the classwork";
		const question = document.createElement("p");
		question.textContent = classwork;
		const answer = document.createElement("p");
		answer.className = "classwork-answer";
		answer.textContent = "Let's solve it slowly";
		const solutionSteps = document.createElement("ol");
		solutionSteps.className = "solution-steps";
		getSolutionSteps(activeSubject, title, teaching, classwork, solution, guide).forEach((step) => {
			const item = document.createElement("li");
			item.textContent = step;
			solutionSteps.append(item);
		});
		classworkDetails.append(summary, question, answer, solutionSteps);

		lesson.append(heading, teachingLabel, teachingText, detailBox, createDictionaryLookup(index), exampleBox, classworkDetails);
		lessonList.append(lesson);
	});
}

function setSubject(subject) {
	activeSubject = subject;
	sessionQuestions = getYearQuestions(subject);
	questionIndex = 0;
	sessionCorrect = 0;
	sessionMistakes = [];
	selectedAnswer = null;
	hasAnswered = false;
	getSavedProgress();
	sessionQuestions = getYearQuestions(activeSubject);
	renderSubjectNavigation();
	renderLessons();
	renderQuestion();
	updatePracticeLabels();
	startTimer();
	updatePracticeLabels();
	startTimer();
}

function shuffleQuestions() {
	const previousFirstQuestion = sessionQuestions[0];
	sessionQuestions = getYearQuestions(activeSubject);
	for (let index = sessionQuestions.length - 1; index > 0; index -= 1) {
		const randomIndex = Math.floor(Math.random() * (index + 1));
		[sessionQuestions[index], sessionQuestions[randomIndex]] = [sessionQuestions[randomIndex], sessionQuestions[index]];
	}
	if (sessionQuestions.length > 1 && sessionQuestions[0] === previousFirstQuestion) {
		[sessionQuestions[0], sessionQuestions[1]] = [sessionQuestions[1], sessionQuestions[0]];
	}
	questionIndex = 0;
	sessionCorrect = 0;
	sessionMistakes = [];
	selectedAnswer = null;
	hasAnswered = false;
	renderQuestion();
	updatePracticeLabels();
	startTimer();
}

function updatePracticeLabels() {
	document.querySelector("#practice-year-badge").textContent = `${activeYear} practice`;
	document.querySelector("#year-note").textContent =
		`${activeYear} revision practice — this app uses original practice questions and lesson-based variations, not official BECE past papers.`;
	document.querySelector("#best-score").textContent =
		getBestScore() > 0 ? `${getBestScore()} / ${setSize}` : "Not set";
}

function renderQuestion() {
	const questions = sessionQuestions;
	const currentQuestion = questions[questionIndex];
	const questionNumber = String(questionIndex + 1).padStart(2, "0");

	document.querySelector("#breadcrumb-subject").textContent = activeSubject;
	document.querySelector("#question-subject").textContent = activeSubject;
	document.querySelector("#session-subject").textContent = activeSubject;
	document.querySelector("#question-number").innerHTML = `QUESTION ${questionNumber} <i></i> ${String(questions.length).padStart(2, "0")}`;
	document.querySelector("#question-progress").style.width = `${((questionIndex + 1) / questions.length) * 100}%`;
	document.querySelector("#question-text").textContent = currentQuestion.question;
	document.querySelector("#set-length").textContent = `${questions.length} questions`;
	document.querySelector("#session-score").textContent = `${sessionCorrect} / ${questionIndex + (hasAnswered ? 1 : 0)}`;
	document.querySelector("#answered-total").textContent = totalAnswered;
	document.querySelector("#correct-total").innerHTML = `${totalCorrect}<small class="score-suffix"> / ${totalAnswered}</small>`;
	document.querySelector("#best-score").textContent =
		getBestScore() > 0 ? `${getBestScore()} / ${setSize}` : "Not set";

	answerList.innerHTML = "";
	currentQuestion.options.forEach((option, index) => {
		const button = document.createElement("button");
		button.type = "button";
		button.className = "answer-option";
		button.setAttribute("aria-pressed", "false");
		button.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + index)}</span><span>${option}</span>`;
		button.addEventListener("click", () => selectAnswer(index));
		answerList.append(button);
	});

	feedback.hidden = true;
	feedback.className = "feedback";
	mistakeReview.hidden = true;
	mistakeList.innerHTML = "";
	checkButton.hidden = false;
	checkButton.disabled = true;
	nextButton.hidden = true;
	selectedAnswer = null;
	hasAnswered = false;
}

function selectAnswer(index) {
	if (hasAnswered) return;
	selectedAnswer = index;
	[...answerList.children].forEach((button, buttonIndex) => {
		button.setAttribute("aria-pressed", buttonIndex === index ? "true" : "false");
	});
	checkButton.disabled = false;
}

function checkAnswer() {
	if (selectedAnswer === null || hasAnswered) return;

	const currentQuestion = sessionQuestions[questionIndex];
	const isCorrect = selectedAnswer === currentQuestion.answer;
	hasAnswered = true;
	totalAnswered += 1;
	if (isCorrect) {
		sessionCorrect += 1;
		totalCorrect += 1;
	} else {
		sessionMistakes.push({
			question: currentQuestion.question,
			selectedOption: currentQuestion.options[selectedAnswer],
			selectedIndex: selectedAnswer,
			correctOption: currentQuestion.options[currentQuestion.answer],
			correctIndex: currentQuestion.answer,
			explanation: currentQuestion.explanation
		});
	}

	[...answerList.children].forEach((button, index) => {
		button.disabled = true;
		if (index === currentQuestion.answer) button.classList.add("correct-answer");
		else if (index === selectedAnswer) button.classList.add("wrong-answer");
	});

	feedback.className = `feedback ${isCorrect ? "correct" : "incorrect"}`;
	feedback.textContent = isCorrect
		? `That's right! ${currentQuestion.explanation}`
		: `Not quite. You picked ${String.fromCharCode(65 + selectedAnswer)}: ${currentQuestion.options[selectedAnswer]}. The correct answer is ${String.fromCharCode(65 + currentQuestion.answer)}: ${currentQuestion.options[currentQuestion.answer]}. ${currentQuestion.explanation}`;
	feedback.hidden = false;
	checkButton.hidden = true;
	nextButton.hidden = false;
	document.querySelector("#session-score").textContent = `${sessionCorrect} / ${questionIndex + 1}`;
	document.querySelector("#answered-total").textContent = totalAnswered;
	document.querySelector("#correct-total").innerHTML = `${totalCorrect}<small class="score-suffix"> / ${totalAnswered}</small>`;
	saveProgress();
}

function showMistakeReview() {
	mistakeList.innerHTML = "";
	if (!sessionMistakes.length) {
		mistakeReview.hidden = true;
		return;
	}
	sessionMistakes.forEach((mistake, index) => {
		const item = document.createElement("article");
		item.className = "mistake-item";

		const question = document.createElement("h5");
		question.textContent = `${index + 1}. ${mistake.question}`;

		const picked = document.createElement("p");
		picked.className = "picked-answer";
		picked.textContent = `You picked ${String.fromCharCode(65 + mistake.selectedIndex)}: ${mistake.selectedOption}`;

		const correct = document.createElement("p");
		correct.className = "review-correct-answer";
		correct.textContent = `Correct answer: ${String.fromCharCode(65 + mistake.correctIndex)}: ${mistake.correctOption}`;

		const explanation = document.createElement("p");
		explanation.className = "review-explanation";
		explanation.textContent = mistake.explanation;

		item.append(question, picked, correct, explanation);
		mistakeList.append(item);
	});
	mistakeReview.hidden = false;
}

function advanceQuestion() {
	if (questionIndex < sessionQuestions.length - 1) {
		questionIndex += 1;
		renderQuestion();
		return;
	}

	const result = sessionCorrect === sessionQuestions.length
		? "Brilliant work! You got every question right."
		: `Set complete! You got ${sessionCorrect} out of ${sessionQuestions.length} correct.`;
	document.querySelector("#question-text").textContent = result;
	document.querySelector("#answer-list").innerHTML = "";
	document.querySelector("#question-number").textContent = "SET COMPLETE";
	document.querySelector("#question-progress").style.width = "100%";
	document.querySelector("#session-score").textContent = `${sessionCorrect} / ${sessionQuestions.length}`;
	feedback.hidden = false;
	feedback.className = "feedback correct";
	feedback.textContent = sessionMistakes.length
		? "Review the questions below, then choose another subject or start this set again."
		: "Choose another subject or start this set again to keep practising.";
	showMistakeReview();
	checkButton.hidden = true;
	nextButton.hidden = true;
	hasAnswered = true;
	stopTimer();
	saveBestScore();
	updatePracticeLabels();
}

subjectSelect.addEventListener("change", (event) => setSubject(event.target.value));
document.querySelector("#year-select").addEventListener("change", (event) => {
	activeYear = event.target.value;
	setSubject(activeSubject);
});
document.querySelector("#set-size-select").addEventListener("change", (event) => {
	setSize = Number(event.target.value);
	setSubject(activeSubject);
});
document.querySelector("#timer-select").addEventListener("change", (event) => {
	timerSeconds = Number(event.target.value);
	setSubject(activeSubject);
});
document.querySelector("#topic-search").addEventListener("input", renderLessons);
attachDictionarySearch(
	document.querySelector("#dictionary-search"),
	document.querySelector("#dictionary-results"),
	6
);
document.querySelector("#clear-topic-search").addEventListener("click", () => {
	document.querySelector("#topic-search").value = "";
	renderLessons();
	document.querySelector("#topic-search").focus();
});
checkButton.addEventListener("click", checkAnswer);
nextButton.addEventListener("click", advanceQuestion);
document.querySelector("#restart-button").addEventListener("click", () => setSubject(activeSubject));
document.querySelector("#shuffle-button").addEventListener("click", shuffleQuestions);
document.querySelector("#home-link").addEventListener("click", () => setSubject(subjects[0]));

const appNotice = document.querySelector("#app-notice");
const installButton = document.querySelector("#install-button");
const isRunningAsInstalledApp = window.matchMedia("(display-mode: standalone)").matches
	|| window.matchMedia("(display-mode: minimal-ui)").matches
	|| window.navigator.standalone === true;

if (isRunningAsInstalledApp) {
	installButton.hidden = true;
}

window.addEventListener("beforeinstallprompt", (event) => {
	event.preventDefault();
	deferredInstallPrompt = event;
	installButton.hidden = false;
});

window.addEventListener("appinstalled", () => {
	deferredInstallPrompt = null;
	appNotice.textContent = "Brigt Way is installed on this device.";
	appNotice.hidden = false;
});

installButton.addEventListener("click", async () => {
	if (!deferredInstallPrompt) {
		appNotice.replaceChildren();
		const message = document.createElement("span");
		message.textContent = "This browser did not provide its one-click install prompt. The desktop shortcut has been set up on this computer. Double-click ";
		const shortcut = document.createElement("strong");
		shortcut.textContent = "Brigt Way";
		const ending = document.createElement("span");
		ending.textContent = " on your desktop to open the app. To install it through your browser instead, use the browser menu: in Edge choose Apps → Install this site as an app; in Chrome choose Cast, save, and share → Install page as app.";
		appNotice.append(message, shortcut, ending);
		appNotice.hidden = false;
		return;
	}
	try {
		await deferredInstallPrompt.prompt();
		const choice = await deferredInstallPrompt.userChoice;
		deferredInstallPrompt = null;
		if (choice.outcome === "accepted") {
			appNotice.textContent = "Installing Brigt Way. Follow the browser prompt to finish.";
		} else {
			appNotice.textContent = "Installation was cancelled. You can try again from this button or open the Brigt Way desktop shortcut.";
		}
		appNotice.hidden = false;
	} catch (error) {
		console.error("Could not start PWA installation.", error);
		appNotice.textContent = "The browser could not start installation. Open the browser menu and choose Install this site as an app.";
		appNotice.hidden = false;
	}
});

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
	navigator.serviceWorker.register("./service-worker.js")
		.then(() => {
			appNotice.textContent = "App ready for offline use after its first load.";
			appNotice.hidden = false;
		})
		.catch((error) => {
			console.error("Could not register the app service worker.", error);
			appNotice.textContent = "Offline support could not start. Reload the page or check the hosting setup.";
			appNotice.hidden = false;
		});
} else {
	appNotice.textContent = "Install and offline support need localhost or a secure HTTPS website; opening the HTML file directly does not support app installation.";
	appNotice.hidden = false;
}

document.addEventListener("keydown", (event) => {
	if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches("input, select, textarea")) return;
	if (/^[1-4]$/.test(event.key) && !hasAnswered) selectAnswer(Number(event.key) - 1);
	if (event.key === "Enter" && !checkButton.hidden && !checkButton.disabled) checkAnswer();
	else if (event.key === "Enter" && !nextButton.hidden) advanceQuestion();
});

getSavedProgress();
sessionQuestions = getYearQuestions(activeSubject);
renderSubjectNavigation();
renderLessons();
renderQuestion();
