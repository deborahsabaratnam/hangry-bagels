import { useState } from 'react';
import bagelMenu from '../data/bagelMenu';
import '../styles/PreOrder.css';

const WHATSAPP_NUMBER = '94776307288';

/* ========================================
   COMPLETE ORDER MENU
======================================== */

const orderCategories = [
    {
        name: 'Classic Bagels',
        products: bagelMenu.filter(
            product => product.category === 'Classic'
        ),
    },
    {
        name: 'Cheese Bagels',
        products: bagelMenu.filter(
            product => product.category === 'Cheese'
        ),
    },
    {
        name: 'Sweet Bagels',
        products: bagelMenu.filter(
            product => product.category === 'Sweet'
        ),
    },
    {
        name: 'Shiopan — Salt Bread',
        products: [
            {
                id: 'shiopan-original',
                name: 'Original',
                price: 320,
            },
            {
                id: 'shiopan-garlic',
                name: 'Garlic',
                price: 370,
            },
            {
                id: 'shiopan-italian-herb',
                name: 'Garlic & Italian Herb',
                price: 390,
            },
        ],
    },
    {
        name: 'Cream Cheese — 25g',
        products: [
            {
                id: 'cream-cheese-italian',
                name: 'Italian Herb',
                price: 150,
            },
            {
                id: 'cream-cheese-coriander',
                name: 'Coriander & Mint',
                price: 150,
            },
        ],
    },
];

const allProducts = orderCategories.flatMap(
    category => category.products
);

const formatPrice = amount =>
    `LKR ${amount.toLocaleString('en-LK')}`;

function getToday() {

    const date = new Date();

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
        date.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day}`;
}


/* ========================================
   QUANTITY CONTROL
======================================== */

function QuantityControl({
    product,
    quantity,
    onChange,
}) {

    return (

        <div className="preorder-quantity">

            <button
                type="button"
                disabled={quantity === 0}
                onClick={() => onChange(product.id, -1)}
                aria-label={`Remove one ${product.name}`}
            >
                −
            </button>

            <span aria-live="polite">
                {quantity}
            </span>

            <button
                type="button"
                onClick={() => onChange(product.id, 1)}
                aria-label={`Add one ${product.name}`}
            >
                +
            </button>

        </div>

    );
}


/* ========================================
   MAIN PRE-ORDER PAGE
======================================== */

function PreOrder() {

    const [quantities, setQuantities] = useState({});

    const [customerName, setCustomerName] =
        useState('');

    const [collectionDate, setCollectionDate] =
        useState('');

    const [notes, setNotes] = useState('');

    const [error, setError] = useState('');

    const [preview, setPreview] = useState('');


    /* ========================================
       ORDER CALCULATIONS
    ======================================== */

    const selectedProducts = allProducts.filter(
        product => (quantities[product.id] || 0) > 0
    );

    const totalQuantity = selectedProducts.reduce(
        (total, product) =>
            total + quantities[product.id],
        0
    );

    const totalPrice = selectedProducts.reduce(
        (total, product) =>
            total + product.price * quantities[product.id],
        0
    );


    /* ========================================
       UPDATE QUANTITY
    ======================================== */

    const updateQuantity = (id, change) => {

        setQuantities(previous => ({

            ...previous,

            [id]: Math.max(
                0,
                (previous[id] || 0) + change
            ),

        }));

        setError('');
        setPreview('');

    };


    /* ========================================
       GENERATE WHATSAPP MESSAGE
    ======================================== */

    const handleSubmit = event => {

        event.preventDefault();

        setError('');
        setPreview('');

        if (totalQuantity === 0) {

            setError(
                'Pick at least one item to continue.'
            );

            return;
        }

        if (!customerName.trim()) {

            setError(
                'Please enter your name.'
            );

            return;
        }

        if (
            !collectionDate ||
            collectionDate < getToday()
        ) {

            setError(
                'Please select a valid collection date.'
            );

            return;
        }

        const formattedDate = new Date(
            `${collectionDate}T00:00:00`
        ).toLocaleDateString('en-GB', {

            day: 'numeric',
            month: 'long',
            year: 'numeric',

        });

        const orderDetails = orderCategories

            .map(category => {

                const items = category.products.filter(
                    product => quantities[product.id] > 0
                );

                if (!items.length) return '';

                const lines = items.map(product => {

                    const quantity =
                        quantities[product.id];

                    return (
                        `${quantity} × ${product.name}` +
                        ` — ${formatPrice(
                            product.price * quantity
                        )}`
                    );

                });

                return [

                    `*${category.name}*`,
                    ...lines,

                ].join('\n');

            })

            .filter(Boolean)

            .join('\n\n');


        const message = [

            'Hi Hangry Bagels!',
            '',

            "I'd like to place a pre-order.",
            '',

            `*Name:* ${customerName.trim()}`,
            '',

            '*MY ORDER*',
            '',

            orderDetails,
            '',

            `*Total items:* ${totalQuantity}`,

            `*Estimated total:* ${formatPrice(totalPrice)}`,
            '',

            `*Preferred collection date:* ${formattedDate}`,
            '',

            notes.trim()
                ? `*Additional requests:* ${notes.trim()}`
                : '',

            '',

            'Please confirm availability and collection details.',
            '',

            'Thank you!',

        ].join('\n');


        /* DEMO MODE */

        if (!WHATSAPP_NUMBER) {

            setPreview(message);

            return;

        }


        /* OPEN WHATSAPP */

        const whatsappURL =

            `https://wa.me/${WHATSAPP_NUMBER}` +

            `?text=${encodeURIComponent(message)}`;

        window.open(

            whatsappURL,

            '_blank',

            'noopener,noreferrer'

        );

    };


    return (

        <main className="preorder-page">

            {/* ========================================
               FULL-SCREEN VIDEO BACKGROUND
            ======================================== */}

            <div
                className="preorder-visual"
                aria-hidden="true"
            >

                <video
                    className="preorder-video"
                    src={`${import.meta.env.BASE_URL}videos/bagel-collection.mp4`}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    tabIndex={-1}
                />

            </div>


            {/* ========================================
               FOREGROUND PAGE CONTENT
            ======================================== */}

            <div className="preorder-layout">

                {/* LEFT SIDE — INTRODUCTION */}

                <section className="preorder-intro">

                    <span className="preorder-eyebrow">

                        YOUR CRAVINGS, SORTED.

                    </span>

                    <h1 className="preorder-headline">

                        LET'S GET

                        <br />

                        BAGELS.

                    </h1>

                    <p className="preorder-description">

                        Pick your favourites, build your order
                        and leave the baking to us.

                    </p>


                </section>


                {/* RIGHT SIDE — ORDER FORM */}

                <form
                    className="preorder-form"
                    onSubmit={handleSubmit}
                >

                    <div className="preorder-form-heading">

                        <span className="preorder-step">

                            STEP 01

                        </span>

                        <h2>Pick your favourites.</h2>

                        <p>

                            Mix, match and make it delicious.

                        </p>

                    </div>


                    {/* PRODUCT CATEGORIES */}

                    <div className="preorder-products">

                        {orderCategories.map(category => (

                            <section
                                className="preorder-category"
                                key={category.name}
                            >

                                <h3>{category.name}</h3>

                                {category.products.map(product => (

                                    <div
                                        className="preorder-product"
                                        key={product.id}
                                    >

                                        <div className="preorder-product-info">

                                            <span className="preorder-product-name">

                                                {product.name}

                                            </span>

                                            <span className="preorder-product-price">

                                                {formatPrice(product.price)}

                                            </span>

                                        </div>

                                        <QuantityControl
                                            product={product}
                                            quantity={
                                                quantities[product.id] || 0
                                            }
                                            onChange={updateQuantity}
                                        />

                                    </div>

                                ))}

                            </section>

                        ))}

                    </div>


                    {/* CUSTOMER DETAILS */}

                    <div className="preorder-form-heading preorder-details-heading">

                        <span className="preorder-step">

                            STEP 02

                        </span>

                        <h2>Make it yours.</h2>

                        <p>

                            Tell us who it's for and when
                            you'd like your bagels.

                        </p>

                    </div>


                    <div className="preorder-fields">

                        {/* CUSTOMER NAME */}

                        <div className="preorder-field">

                            <label htmlFor="customer-name">

                                Your name

                            </label>

                            <input
                                id="customer-name"
                                type="text"
                                autoComplete="name"
                                placeholder="Enter your name"
                                value={customerName}
                                maxLength={80}
                                required
                                onChange={event => {

                                    setCustomerName(
                                        event.target.value
                                    );

                                    setPreview('');

                                }}
                            />

                        </div>


                        {/* COLLECTION DATE */}

                        <div className="preorder-field">

                            <label htmlFor="collection-date">

                                Preferred collection date

                            </label>

                            <input
                                id="collection-date"
                                type="date"
                                min={getToday()}
                                value={collectionDate}
                                required
                                onChange={event => {

                                    setCollectionDate(
                                        event.target.value
                                    );

                                    setPreview('');

                                }}
                            />

                        </div>


                        {/* ADDITIONAL REQUESTS */}

                        <div className="preorder-field">

                            <label htmlFor="order-notes">

                                Additional requests

                                <span> (optional)</span>

                            </label>

                            <textarea
                                id="order-notes"
                                rows={4}
                                maxLength={500}
                                placeholder="Anything we should know?"
                                value={notes}
                                onChange={event => {

                                    setNotes(
                                        event.target.value
                                    );

                                    setPreview('');

                                }}
                            />

                        </div>

                    </div>


                    {/* ORDER SUMMARY */}

                    <div
                        className="preorder-summary"
                        aria-live="polite"
                    >

                        <div className="preorder-summary-row">

                            <span>Total items</span>

                            <strong>{totalQuantity}</strong>

                        </div>

                        <div className="preorder-summary-row preorder-total">

                            <span>Estimated total</span>

                            <strong>

                                {formatPrice(totalPrice)}

                            </strong>

                        </div>

                    </div>


                    {/* VALIDATION ERROR */}

                    {error && (

                        <p
                            className="preorder-error"
                            role="alert"
                        >

                            {error}

                        </p>

                    )}


                    {/* SUBMIT BUTTON */}

                    <button
                        type="submit"
                        className="preorder-submit"
                    >

                        <span>Order via WhatsApp</span>

                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                        >

                            <path
                                d="M6 18L18 6M7 6H18V17"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />

                        </svg>

                    </button>


                    {/* ORDER DISCLAIMER */}

                    <p className="preorder-disclaimer">

                        All orders are subject to availability
                        and confirmation via WhatsApp.
                        Your order is not confirmed until
                        you hear back from us.

                    </p>


                    {/* TEMPORARY DEMO PREVIEW */}

                    {preview && (

                        <div className="preorder-preview">

                            <h3>WhatsApp message preview</h3>

                            <p>

                                Demo mode — no message has been sent.

                            </p>

                            <pre>{preview}</pre>

                        </div>

                    )}

                </form>

            </div>

        </main>

    );
}

export default PreOrder;