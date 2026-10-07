@layer reset, base, components, utilities;
@layer reset {
    *,
    *::before,
    *::after {
        box-sizing: border-box;
    }

    body,
    h1,
    h2,
    p,
    figure {
        margin: 0;
    }
}
@layer reset, base, components, utilities;


 =========================
   RESET LAYER
   ========================= 
@layer reset {
    *,
    *::before,
    *::after {
        box-sizing: border-box;
    }

    body,
    h1,
    h2,
    p,
    figure {
        margin: 0;
    }
}


/* =========================
   BASE LAYER
   ========================= */
@layer base {

    :root {
        --space: 1rem;
        --color-bg: #f4f9ff;
        --color-text: #1b222b;
        --color-accent: #0050b5;
    }

    body {
        font-family: system-ui, sans-serif;
        line-height: 1.5;
        color: var(--color-text);
        background: var(--color-bg);
        padding: var(--space);
    }

    input,
    textarea,
    button {
        font: inherit;
    }

    /* TASK 8 EXPERIMENT */
    #schedule-heading {
        color: crimson;
    }
}


/* =========================
   COMPONENTS LAYER
   ========================= */
@layer components {

    /* TASK 8 EXPERIMENT */
    h2 {
        color: var(--color-accent);
    }
}


/* =========================
   UTILITIES LAYER
   ========================= */
@layer utilities {

    .text-muted {
        color: #47596d;
    }
}
@layer base {

    :root {
        color-scheme: light dark;

        --space: 1rem;

        --color-bg:
            light-dark(
                oklch(98% 0.01 255),
                oklch(20% 0.02 255)
            );

        --color-text:
            light-dark(
                oklch(25% 0.02 255),
                oklch(94% 0.01 255)
            );

        --color-accent:
            light-dark(
                oklch(45% 0.18 255),
                oklch(75% 0.12 255)
            );

        --color-surface:
            color-mix(
                in oklch,
                var(--color-bg) 92%,
                var(--color-accent)
            );

        --color-border:
            color-mix(
                in oklch,
                var(--color-text) 55%,
                var(--color-bg)
            );
    }


    body {
        font-family: system-ui, sans-serif;
        line-height: 1.5;

        color: var(--color-text);
        background: var(--color-bg);

        padding: var(--space);
    }


    input,
    textarea,
    button {
        font: inherit;
    }
}


@layer components {

    /* Submit Button */
    button[type="submit"] {
        color: var(--color-bg);
        background: var(--color-accent);

        border: 0;
        padding: 0.6rem 1rem;

        cursor: pointer;
    }


    /* Submit Button Hover */
    button[type="submit"]:hover {
        background: color-mix(
            in oklch,
            var(--color-accent),
            black 15%
        );
    }


    /* SVG Icons */
    svg {
        color: var(--color-accent);
    }
}


@layer utilities {

    .text-muted {
        color: color-mix(
            in oklch,
            var(--color-text) 65%,
            var(--color-bg)
            svg {
    color: var(--color-accent);
}
        );
    }
}