function FailedBatchCharacter({ paint }) {

    return (

        <g
            stroke="#654330"
            strokeWidth="3.5"
            strokeLinejoin="round"
            strokeLinecap="round"
        >

            {/* SWEATER */}

            <path
                d="M410 239
                   Q338 240 328 306
                   L300 419
                   Q305 449 365 448
                   H650
                   Q694 443 676 389
                   L637 291
                   Q621 240 550 239 Z"
                fill={paint('shirt')}
            />

            {/* NECK */}

            <path
                d="M442 209
                   L438 251
                   Q480 290 524 249
                   L520 207 Z"
                fill={paint('skin')}
            />

            {/* COLLAR */}

            <path
                d="M430 250 Q480 303 535 250"
                fill="none"
                stroke="#C5A581"
                strokeWidth="12"
            />

            {/* APRON STRAPS */}

            <path
                d="M420 245 L390 331
                   M540 245 L570 331"
                fill="none"
                stroke="#334658"
                strokeWidth="17"
            />

            {/* APRON */}

            <path
                d="M390 327
                   Q480 350 570 327
                   L606 448
                   H354 Z"
                fill={paint('apron')}
                stroke="#263747"
            />

            {/* APRON STRIPES */}

            <g
                clipPath={paint('apron-clip')}
                stroke="#E6D9C4"
                strokeWidth="3"
                fill="none"
            >

                <path
                    d="M408 337 L389 448
                       M440 343 L430 448
                       M480 345 V448
                       M520 343 L530 448
                       M552 337 L571 448"
                />

            </g>

            {/* ========================================
                HEAD
            ======================================== */}

            <g className="failed-batch-head">

                {/* BACK HAIR */}

                <path
                    d="M389 208
                       Q357 189 369 149
                       Q349 120 375 98
                       Q367 62 403 55
                       Q416 24 451 36
                       Q480 15 509 34
                       Q546 23 564 55
                       Q601 62 591 97
                       Q621 121 599 151
                       Q619 190 588 210
                       Q595 250 557 257
                       L410 250 Z"
                    fill={paint('hair')}
                    stroke="#35231E"
                />

                <path
                    d="M561 180
                       Q610 184 603 226
                       Q620 256 585 275
                       Q551 279 543 243 Z"
                    fill={paint('hair')}
                    stroke="#35231E"
                />

                {/* EAR */}

                <ellipse
                    cx="568"
                    cy="163"
                    rx="18"
                    ry="25"
                    fill={paint('skin')}
                />

                <path
                    d="M568 153 Q581 161 569 174"
                    fill="none"
                    stroke="#AE734D"
                    strokeWidth="3"
                />

                {/* FACE */}

                <path
                    d="M393 117
                       Q395 72 475 65
                       Q557 67 566 128
                       L558 184
                       Q545 237 481 247
                       Q421 244 400 194 Z"
                    fill={paint('skin')}
                />

                {/* FRONT HAIR */}

                <path
                    d="M390 128
                       Q375 72 421 52
                       Q456 35 483 59
                       Q526 35 554 66
                       Q586 91 565 137
                       Q550 114 533 102
                       Q499 91 483 67
                       Q458 96 425 101
                       Q406 110 390 128 Z"
                    fill={paint('hair')}
                    stroke="#35231E"
                />

                {/* CURL DETAILS */}

                <path
                    d="M399 90 Q419 59 456 64
                       M514 62 Q547 69 557 99
                       M381 145 Q365 169 390 186
                       M582 202 Q601 222 579 237"
                    stroke="#926C4D"
                    strokeWidth="3"
                    fill="none"
                />

                {/* WORRIED EYEBROWS */}

                <g className="failed-batch-eyebrows">

                    <path
                        d="M415 132
                           Q432 130 450 117

                           M494 117
                           Q511 131 531 134"
                        stroke="#493024"
                        strokeWidth="5"
                        fill="none"
                    />

                </g>

                {/* EYES LOOKING TOWARDS BAGEL */}

                {[434, 514].map((x, index) => (

                    <g
                        key={index}
                        className="failed-batch-eye"
                    >

                        <ellipse
                            cx={x}
                            cy="151"
                            rx="19"
                            ry="22"
                            fill="#FFF9EF"
                            stroke="#654330"
                            strokeWidth="2.5"
                        />

                        <g
                            className="failed-batch-pupil"
                            stroke="none"
                        >

                            <circle
                                cx={x - 7}
                                cy="156"
                                r="11"
                                fill="#35231E"
                            />

                            <circle
                                cx={x - 10}
                                cy="151"
                                r="4"
                                fill="#FFFFFF"
                            />

                        </g>

                    </g>

                ))}

                {/* NOSE */}

                <path
                    d="M473 151
                       Q465 174 472 178
                       L481 177"
                    fill="none"
                    stroke="#A76C48"
                    strokeWidth="3"
                />

                {/* CHEEKS */}

                <ellipse
                    cx="420"
                    cy="185"
                    rx="17"
                    ry="8"
                    fill="#D68E77"
                    opacity="0.6"
                    stroke="none"
                />

                <ellipse
                    cx="535"
                    cy="185"
                    rx="17"
                    ry="8"
                    fill="#D68E77"
                    opacity="0.6"
                    stroke="none"
                />

                {/* DISAPPOINTED EXPRESSION */}

                <path
                    d="M452 211
                       Q478 183 505 209
                       Q478 204 452 211 Z"
                    fill="#713D2F"
                    stroke="#713D2F"
                    strokeWidth="2"
                />

                {/* FLOUR ON CHEEK */}

                <g
                    fill="#FFF2D6"
                    stroke="none"
                    opacity="0.85"
                >

                    <circle cx="541" cy="186" r="5" />
                    <circle cx="548" cy="181" r="3" />
                    <circle cx="546" cy="191" r="3" />

                </g>

            </g>

            {/* ========================================
                ARM HOLDING BAGEL
            ======================================== */}

            <g className="failed-batch-bagel-arm">

                {/* SLEEVE */}

                <path
                    d="M325 304
                       Q280 350 286 403
                       Q290 438 333 437
                       Q366 433 373 389
                       L378 348
                       Q350 315 325 304 Z"
                    fill={paint('shirt')}
                />

                {/* SLEEVE FOLDS */}

                <path
                    d="M298 390 Q320 409 345 394
                       M299 407 Q321 425 345 410"
                    fill="none"
                    stroke="#C5A581"
                    strokeWidth="3"
                />

                {/* FOREARM */}

                <path
                    d="M303 390
                       Q288 374 291 340
                       L307 266
                       Q310 249 326 252
                       Q343 256 342 274
                       L336 353
                       Q351 382 332 400
                       Q316 406 303 390 Z"
                    fill={paint('skin')}
                />

                {/* ROCK-HARD BAGEL */}

                <g transform="rotate(-15 330 242)">

                    <path
                        d="M283 242
                           a47 44 0 1 0 94 0
                           a47 44 0 1 0 -94 0

                           M313 242
                           a17 15 0 1 1 34 0
                           a17 15 0 1 1 -34 0"
                        fillRule="evenodd"
                        fill={paint('baked-bagel')}
                        stroke="#79401F"
                        strokeWidth="3"
                    />

                    {/* CRUST HIGHLIGHT */}

                    <path
                        d="M293 226
                           Q307 201 333 204"
                        fill="none"
                        stroke="#F1C384"
                        strokeWidth="5"
                        opacity="0.65"
                    />

                    {/* HARD CRUST CRACKS */}

                    <path
                        d="M295 217
                           L305 226
                           L299 235

                           M354 207
                           L350 219
                           L360 226

                           M359 263
                           L348 257

                           M304 273
                           L313 264"
                        fill="none"
                        stroke="#79401F"
                        strokeWidth="2.5"
                    />

                </g>

                {/* HAND HOLDING BAGEL */}

                <path
                    d="M306 267
                       Q293 255 301 244
                       L316 230
                       Q326 227 328 236
                       L318 248
                       L335 245
                       Q345 248 340 256
                       L324 269
                       Q315 277 306 267 Z"
                    fill={paint('skin')}
                />

                <path
                    d="M308 254 L324 245
                       M313 261 L330 252"
                    fill="none"
                    stroke="#B17B51"
                    strokeWidth="2"
                />

            </g>

            {/* ========================================
                HAND ON FOREHEAD
            ======================================== */}

            <g className="failed-batch-forehead-arm">

                {/* SLEEVE */}

                <path
                    d="M635 304
                       Q678 342 683 394
                       Q679 437 640 439
                       Q608 438 594 399
                       L582 355
                       Q605 318 635 304 Z"
                    fill={paint('shirt')}
                />

                {/* SLEEVE FOLDS */}

                <path
                    d="M615 389 Q640 408 666 389
                       M619 407 Q643 425 666 409"
                    fill="none"
                    stroke="#C5A581"
                    strokeWidth="3"
                />

                {/* FOREARM */}

                <path
                    d="M630 389
                       Q612 373 604 340
                       L566 183
                       Q561 170 568 157
                       Q572 149 580 158
                       L598 187
                       L645 343
                       Q659 376 646 389 Z"
                    fill={paint('skin')}
                />

                {/* HAND AND FINGERS */}

                <path
                    d="M566 184
                       L549 147
                       Q545 137 551 134
                       Q557 131 563 141

                       L575 163
                       L563 127
                       Q562 118 569 118
                       Q576 119 579 128

                       L592 163
                       L585 134
                       Q584 125 591 126
                       Q598 127 600 138

                       L608 176
                       Q610 193 596 201 Z"
                    fill={paint('skin')}
                />

                <path
                    d="M575 163 L584 181
                       M592 163 L599 182"
                    stroke="#B17B51"
                    strokeWidth="2"
                    fill="none"
                />

            </g>

        </g>

    );
}

export default FailedBatchCharacter;