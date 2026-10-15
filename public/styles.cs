
/* General reset */
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    line-height: 1.6;
    color: #222;
    background-color: #f4f6f8;
}

.skip-link {
    position: absolute;
    top: -100px;
    left: 10px;
    padding: 10px;
    background: #17365d;
    color: white;
    z-index: 10;
}

.skip-link:focus {
    top: 10px;
}

/* Task 1: Header Flexbox */
header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
    padding: 20px;
    background-color: #17365d;
    color: white;
}

header h1 {
    margin: 0;
    font-size: 1.6rem;
}

/* Task 2: Navigation Flexbox */
nav ul {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 1.5rem;
    list-style: none;
    margin: 0;
    padding: 0;
}

nav a {
    color: white;
    text-decoration: none;
}

nav a:hover,
nav a:focus-visible {
    text-decoration: underline;
}

/* Main content */
main {
    max-width: 1100px;
    margin-inline: auto;
    padding: 20px;
}

section {
    margin-block-end: 2rem;
    padding: 20px;
    background-color: white;
    border-radius: 8px;
}

h2 {
    margin-block-start: 0;
    color: #17365d;
}

/* Task 4: Schedule two-column Grid */
#schedule {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 1rem;
}

.span-all {
    grid-column: 1 / -1;
}

/* Table */
#schedule table {
    grid-column: 1 / -1;
    width: 100%;
    border-collapse: collapse;
}

#schedule caption {
    padding: 8px;
    font-weight: bold;
    text-align: left;
}

#schedule th,
#schedule td {
    padding: 12px;
    border: 1px solid #ccc;
    text-align: left;
}

#schedule thead {
    background-color: #17365d;
    color: white;
}

/* Task 3: Figure Flexbox */
figure {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
    margin: 0;
    padding: 15px;
    background-color: #e8eef6;
    border-radius: 6px;
}

figure svg {
    flex-shrink: 0;
}

/* Divider */
.divider {
    display: block;
    margin: 1rem auto;
}

/* Task 5: Form two-column Grid */
#feedback-form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    margin: 0;
}

#feedback-form fieldset {
    grid-column: 1 / -1;
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
}

.radio {
    display: flex;
    align-items: center;
    gap: 0.4rem;
}

input,
textarea,
button {
    font: inherit;
}

input[type="text"],
input[type="email"],
textarea {
    width: 100%;
    padding: 10px;
    border: 1px solid #999;
    border-radius: 5px;
}

textarea {
    resize: vertical;
}

button {
    padding: 10px 16px;
    border: 0;
    border-radius: 5px;
    background-color: #17365d;
    color: white;
    cursor: pointer;
}

button:hover,
button:focus-visible {
    background-color: #28558a;
}

/* Task 9: Selected booking button */
#schedule button.selected {
    background-color: #218838;
    outline: 3px solid #b7e4c7;
}

/* Booking status */
#booking-status {
    margin: 0;
    font-weight: bold;
    color: #17365d;
}

/* Footer */
footer {
    padding: 20px;
    text-align: center;
    background-color: #17365d;
    color: white;
}

/* Task 6: Responsive single-column layouts */
@media (max-width: 600px) {
    header {
        flex-direction: column;
        align-items: flex-start;
    }

    #schedule,
    #feedback-form {
        grid-template-columns: 1fr;
    }

    #schedule > *,
    #feedback-form > *,
    #feedback-form fieldset {
        grid-column: 1 / -1;
    }

    nav ul {
        gap: 1rem;
    }

    main {
        padding: 10px;
    }

    section {
        padding: 15px;
    }
}
