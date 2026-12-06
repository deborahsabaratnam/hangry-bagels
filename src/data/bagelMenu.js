
const BASE = import.meta.env.BASE_URL;

const bagelImage = (name) =>
    `${BASE}images/menu/bagels/${name}.webp`;

const menuIngredients = (folder, prefix) =>
    [1, 2, 3].map(
        (number) =>
            `${BASE}images/menu/ingredients/${folder}/${prefix}-0${number}.webp`
    );

const existingToppings = (name) =>
    [1, 2, 3].map(
        (number) =>
            `${BASE}images/toppings/${name}-${number}.webp`
    );

const ingredients = {
    pumpkin: menuIngredients("pumpkin", "pumpkin-seed"),
    sesame: existingToppings("sesame"),
    poppy: existingToppings("poppy"),
    onion: existingToppings("onion"),
    garlic: existingToppings("garlic"),
    cheddar: menuIngredients("cheddar", "cheddar"),
    jalapeno: menuIngredients("jalapeno", "jalapeno"),
    chilli: menuIngredients("chilli", "chilli-flake"),
    herbs: menuIngredients("herbs", "herb"),
    cinnamon: menuIngredients("cinnamon", "cinnamon"),
    cinnamonCrunch: menuIngredients(
        "cinnamon-crunch",
        "cinnamon-crunch"
    ),
};

export const bagelMenu = [
    {
        id: "plain",
        name: "Plain Bagel",
        shortName: "Plain",
        category: "Classic",
        price: 150,
        description: "Simple. Classic. A timeless favourite.",
        image: bagelImage("plain-bagel"),
        ingredients: [],
    },
    {
        id: "pumpkin-seed",
        name: "Pumpkin Seed",
        shortName: "Pumpkin Seed",
        category: "Classic",
        price: 220,
        description: "A little nutty, a little crunchy, and full of character.",
        image: bagelImage("pumpkin-seed"),
        ingredients: [
            ...ingredients.pumpkin,
        ],
    },
    {
        id: "sesame-seed",
        name: "Sesame Seed",
        shortName: "Sesame Seed",
        category: "Classic",
        price: 220,
        description: "A classic bagel with a delicious sesame crunch.",
        image: bagelImage("sesame-seed"),
        ingredients: [
            ...ingredients.sesame,
        ],
    },
    {
        id: "poppy-seed",
        name: "Poppy Seed",
        shortName: "Poppy Seed",
        category: "Classic",
        price: 220,
        description: "Tiny seeds. Delicate crunch. Big bagel energy.",
        image: bagelImage("poppy-seed"),
        ingredients: [
            ...ingredients.poppy,
        ],
    },
    {
        id: "everything-kinda",
        name: "Everything - Kinda",
        shortName: "Everything",
        category: "Classic",
        price: 270,
        description: "A little bit of everything, for a whole lot of flavour.",
        image: bagelImage("everything-kinda"),
        ingredients: [
            ...ingredients.sesame,
            ...ingredients.poppy,
            ...ingredients.onion,
            ...ingredients.garlic,
        ],
    },
    {
        id: "cheddar-jalapeno",
        name: "Cheddar & Jalapeno",
        shortName: "Cheddar & Jalapeno",
        category: "Cheese",
        price: 300,
        description: "Cheesy goodness with a little jalapeno kick.",
        image: bagelImage("cheddar-jalapeno"),
        ingredients: [
            ...ingredients.cheddar,
            ...ingredients.jalapeno,
        ],
    },
    {
        id: "spicy-cheddar-herb",
        name: "Spicy Cheddar & Herb",
        shortName: "Spicy Cheddar",
        category: "Cheese",
        price: 320,
        description: "Bold, cheesy, herby and just the right kind of spicy.",
        image: bagelImage("spicy-cheddar-herb"),
        ingredients: [
            ...ingredients.cheddar,
            ...ingredients.chilli,
            ...ingredients.herbs,
        ],
    },
    {
        id: "cinnamon-crunch",
        name: "Cinnamon Crunch",
        shortName: "Cinnamon Crunch",
        category: "Sweet",
        price: 250,
        description: "Warm cinnamon sweetness with a satisfying crunch.",
        image: bagelImage("cinnamon-crunch"),
        ingredients: [
            ...ingredients.cinnamon,
            ...ingredients.cinnamonCrunch,
        ],
    },
];

export default bagelMenu;
