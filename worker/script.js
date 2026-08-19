document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("wcbForm");

    const pages = document.querySelectorAll(".form-page");

    const dots = document.querySelectorAll(".page-dot");

    const nextButton = document.getElementById("nextButton");

    const previousButton =
        document.getElementById("previousButton");

    const progressFill =
        document.getElementById("progressFill");

    const progressText =
        document.getElementById("progressText");

    const pageTitle =
        document.getElementById("pageTitle");

    const footerPage =
        document.getElementById("footerPage");

    let currentPage = 1;


    /* =========================================
       PAGE TITLES
    ========================================== */

    const pageTitles = {

        1: "Return to Work & Recovery",

        2: "Pain & Medical Treatment",

        3: "Certification & Submission"

    };


    /* =========================================
       SHOW PAGE
    ========================================== */

    function showPage(pageNumber) {

        currentPage = pageNumber;


        pages.forEach(page => {

            page.classList.remove("active");

            if (
                Number(page.dataset.page)
                === pageNumber
            ) {

                page.classList.add("active");

            }

        });


        dots.forEach(dot => {

            const number =
                Number(dot.dataset.page);

            dot.classList.remove(
                "active",
                "completed"
            );

            if (number === pageNumber) {

                dot.classList.add("active");

            }

            if (number < pageNumber) {

                dot.classList.add("completed");

            }

        });


        progressFill.style.width =
            `${(pageNumber / 3) * 100}%`;


        progressText.textContent =
            `Page ${pageNumber} of 3`;


        pageTitle.textContent =
            pageTitles[pageNumber];


        footerPage.textContent =
            pageNumber;


        previousButton.disabled =
            pageNumber === 1;


        if (pageNumber === 3) {

            nextButton.style.display =
                "none";

            updateSummary();

        } else {

            nextButton.style.display =
                "block";

            nextButton.textContent =
                "Next →";

        }


        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }


    /* =========================================
       NEXT
    ========================================== */

    nextButton.addEventListener(
        "click",
        () => {

            if (currentPage < 3) {

                showPage(
                    currentPage + 1
                );

            }

        }
    );


    /* =========================================
       PREVIOUS
    ========================================== */

    previousButton.addEventListener(
        "click",
        () => {

            if (currentPage > 1) {

                showPage(
                    currentPage - 1
                );

            }

        }
    );


    /* =========================================
       PAGE DOT NAVIGATION
    ========================================== */

    dots.forEach(dot => {

        dot.addEventListener(
            "click",
            () => {

                const page =
                    Number(
                        dot.dataset.page
                    );

                showPage(page);

            }
        );

    });


    /* =========================================
       RADIO GREEN TICK
    ========================================== */

    const radioButtons =
        document.querySelectorAll(
            'input[type="radio"]'
        );


    radioButtons.forEach(radio => {

        radio.addEventListener(
            "change",
            () => {

                const group =
                    document.querySelectorAll(
                        `input[name="${radio.name}"]`
                    );


                group.forEach(input => {

                    const option =
                        input.closest(".option");

                    if (!option) return;

                    if (input.checked) {

                        option.classList.add(
                            "selected"
                        );

                    } else {

                        option.classList.remove(
                            "selected"
                        );

                    }

                });


                updateSummary();

            }
        );

    });


    /* =========================================
       INPUT GREEN TICKS
    ========================================== */

    const trackedInputs = [

        "expectedReturn",

        "concerns",

        "employerContact",

        "contactDate",

        "recoveryComments",

        "providerType",

        "providerName",

        "lastTreatmentDate",

        "lastProvider",

        "nextTreatmentDate",

        "nextProvider",

        "frequency",

        "medicationName",

        "exerciseList",

        "otherInformation"

    ];


    trackedInputs.forEach(id => {

        const input =
            document.getElementById(id);

        if (!input) return;


        input.addEventListener(
            "input",
            () => {

                updateFieldTick(input);

                updateSummary();

            }
        );


        input.addEventListener(
            "change",
            () => {

                updateFieldTick(input);

                updateSummary();

            }
        );

    });


    function updateFieldTick(input) {

        const tick =
            document.querySelector(
                `.field-tick[data-for="${input.id}"]`
            );

        if (!tick) return;


        const hasValue =
            input.value.trim() !== "";


        tick.classList.toggle(
            "visible",
            hasValue
        );

    }


    /* =========================================
       PAIN RANGE
    ========================================== */

    const painRange =
        document.getElementById(
            "painRange"
        );

    const painValue =
        document.getElementById(
            "painValue"
        );


    painRange.addEventListener(
        "input",
        () => {

            const value =
                painRange.value;

            painValue.textContent =
                value;


            const percentage =
                ((value - 1) / 9) * 100;


            painRange.style.background =
                `linear-gradient(
                    90deg,
                    #16a34a 0%,
                    #16a34a ${percentage}%,
                    #dbe8ec ${percentage}%,
                    #dbe8ec 100%
                )`;


            document.getElementById(
                "summaryPain"
            ).textContent = value;

        }
    );


    /* =========================================
       MEDICAL TREATMENT
    ========================================== */

    const medicalRadios =
        document.querySelectorAll(
            'input[name="medicalTreatment"]'
        );

    const medicalDetails =
        document.getElementById(
            "medicalDetails"
        );


    medicalRadios.forEach(radio => {

        radio.addEventListener(
            "change",
            () => {

                if (
                    radio.checked &&
                    radio.value === "yes"
                ) {

                    medicalDetails.classList.remove(
                        "hidden"
                    );

                } else if (
                    radio.checked &&
                    radio.value === "no"
                ) {

                    medicalDetails.classList.add(
                        "hidden"
                    );

                }

                updateSummary();

            }
        );

    });


    /* =========================================
       MEDICATION
    ========================================== */

    const medicationRadios =
        document.querySelectorAll(
            'input[name="medication"]'
        );

    const medicationDetails =
        document.getElementById(
            "medicationDetails"
        );


    medicationRadios.forEach(radio => {

        radio.addEventListener(
            "change",
            () => {

                if (
                    radio.checked &&
                    radio.value === "yes"
                ) {

                    medicationDetails.classList.remove(
                        "hidden"
                    );

                } else {

                    medicationDetails.classList.add(
                        "hidden"
                    );

                }

                updateSummary();

            }
        );

    });


    /* =========================================
       SUMMARY
    ========================================== */

    function getSelected(name) {

        const selected =
            document.querySelector(
                `input[name="${name}"]:checked`
            );

        return selected
            ? selected.value
            : null;

    }


    function updateSummary() {

        const claim =
            document.getElementById(
                "claimNumber"
            ).value || "Not provided";


        document.getElementById(
            "summaryClaim"
        ).textContent = claim;


        /* RETURN */

        const returnStatus =
            getSelected("returnStatus");


        const returnText = {

            "not-missed":
                "No missed time",

            "not-returned":
                "Not returned",

            "returned":
                "Returned to work"

        };


        document.getElementById(
            "summaryReturn"
        ).textContent =
            returnText[returnStatus]
            || "Not provided";


        /* WORK */

        const workStatus =
            getSelected("workStatus");


        const workText = {

            "full-regular":
                "Full duties, regular hours",

            "full-reduced":
                "Full duties, reduced hours",

            "modified-regular":
                "Modified duties, regular hours",

            "modified-reduced":
                "Modified duties, reduced hours",

            "other":
                "Other"

        };


        document.getElementById(
            "summaryWork"
        ).textContent =
            workText[workStatus]
            || "Not provided";


        /* RECOVERY */

        const recovery =
            getSelected("recovery");


        const recoveryText = {

            "not-recovered":
                "Not fully recovered",

            "recovered":
                "Fully recovered"

        };


        document.getElementById(
            "summaryRecovery"
        ).textContent =
            recoveryText[recovery]
            || "Not provided";


        /* TREATMENT */

        const treatment =
            getSelected(
                "medicalTreatment"
            );


        document.getElementById(
            "summaryTreatment"
        ).textContent =
            treatment === "yes"
                ? "Yes"
                : treatment === "no"
                    ? "No"
                    : "Not provided";


        /* MEDICATION */

        const medication =
            getSelected(
                "medication"
            );


        document.getElementById(
            "summaryMedication"
        ).textContent =
            medication === "yes"
                ? "Yes"
                : medication === "no"
                    ? "No"
                    : "Not provided";


        /* EXERCISES */

        const exercises =
            getSelected(
                "exercises"
            );


        document.getElementById(
            "summaryExercises"
        ).textContent =
            exercises === "yes"
                ? "Yes"
                : exercises === "no"
                    ? "No"
                    : "Not provided";

    }


    /* =========================================
       PRIVACY / SUBMIT
    ========================================== */

    const privacy =
        document.getElementById(
            "privacy"
        );

    const submitButton =
        document.getElementById(
            "submitButton"
        );


    privacy.addEventListener(
        "change",
        () => {

            submitButton.disabled =
                !privacy.checked;

        }
    );


    /* =========================================
       FORM SUBMIT
    ========================================== */

    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            if (!privacy.checked) {

                return;

            }


            const success =
                document.getElementById(
                    "successMessage"
                );


            success.classList.remove(
                "hidden"
            );


            submitButton.textContent =
                "Submitted ✓";


            submitButton.disabled =
                true;


            success.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }
    );


    /* =========================================
       CLAIM NUMBER LIVE UPDATE
    ========================================== */

    document
        .getElementById("claimNumber")
        .addEventListener(
            "input",
            updateSummary
        );


    /* =========================================
       INITIAL STATE
    ========================================== */

    showPage(1);

    updateSummary();

});