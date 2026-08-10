document.addEventListener("DOMContentLoaded", () => {

    /* elements */

    const sidebar =
        document.getElementById("hunterSidebar");

    const doorTrigger =
        document.getElementById("doorTrigger");

    const doorExit =
        document.getElementById("doorExit");

    const scanLine =
        document.getElementById("scanLine");

    const copyButton =
        document.getElementById("copyBtn");


    /* sliding door */

    function openDoor() {

        if (!sidebar) {
            console.warn(
                "Hunter Team: #hunterSidebar was not found."
            );
            return;
        }

        sidebar.classList.add("door-open");

        if (doorTrigger) {
            doorTrigger.setAttribute(
                "aria-expanded",
                "true"
            );

            doorTrigger.textContent =
                "CLOSE ENTRANCE";
        }

        triggerScan();
    }


    function closeDoor() {

        if (!sidebar) {
            return;
        }

        sidebar.classList.remove("door-open");

        if (doorTrigger) {
            doorTrigger.setAttribute(
                "aria-expanded",
                "false"
            );

            doorTrigger.textContent =
                "OPEN ENTRANCE";
        }

        triggerScan();
    }


    function toggleDoor() {

        if (!sidebar) {
            console.warn(
                "Hunter Team: #hunterSidebar was not found."
            );
            return;
        }

        if (
            sidebar.classList.contains("door-open")
        ) {
            closeDoor();
        } else {
            openDoor();
        }
    }


    /* =====================================================
       OPEN BUTTON
       ===================================================== */

    if (doorTrigger) {

        doorTrigger.addEventListener(
            "click",
            toggleDoor
        );

    }


    /* =====================================================
       EXIT BUTTON
       ===================================================== */

    if (doorExit) {

        doorExit.addEventListener(
            "click",
            closeDoor
        );

    }


    /* =====================================================
       SCAN EFFECT
       ===================================================== */

    function triggerScan() {

        if (!scanLine) {
            return;
        }

        scanLine.classList.remove("active");

        void scanLine.offsetWidth;

        scanLine.classList.add("active");

        setTimeout(() => {

            scanLine.classList.remove("active");

        }, 1300);
    }


    /* =====================================================
       COPY INVITE
       ===================================================== */

    if (copyButton) {

        copyButton.addEventListener(
            "click",
            async () => {

                const inviteLink =
                    "https://www.chess.com/club/hunter-team/join?utm_campaign=club_invite_link&utm_source=chesscom&utm_medium=copy";

                try {

                    await navigator.clipboard.writeText(
                        inviteLink
                    );

                    showCopiedState();

                } catch (error) {

                    fallbackCopy(inviteLink);

                }

            }
        );

    }


    function showCopiedState() {

        if (!copyButton) {
            return;
        }

        copyButton.textContent =
            "✓ LINK COPIED!";

        copyButton.classList.add(
            "copied"
        );

        setTimeout(() => {

            copyButton.textContent =
                "COPY INVITE LINK";

            copyButton.classList.remove(
                "copied"
            );

        }, 1800);
    }


    function fallbackCopy(text) {

        if (!copyButton) {
            return;
        }

        const textarea =
            document.createElement("textarea");

        textarea.value = text;

        textarea.style.position =
            "fixed";

        textarea.style.left =
            "-9999px";

        textarea.style.top =
            "0";

        document.body.appendChild(
            textarea
        );

        textarea.focus();
        textarea.select();

        try {

            document.execCommand(
                "copy"
            );

            showCopiedState();

        } catch (error) {

            copyButton.textContent =
                "COPY FAILED";

            setTimeout(() => {

                copyButton.textContent =
                    "COPY INVITE LINK";

            }, 1800);

        }

        document.body.removeChild(
            textarea
        );
    }


    /* =====================================================
       KEYBOARD CONTROLS
       ===================================================== */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key.toLowerCase() === "o" &&
                !isTyping(event.target)
            ) {

                toggleDoor();

            }


            if (
                event.key === "Escape" &&
                sidebar?.classList.contains(
                    "door-open"
                )
            ) {

                closeDoor();

            }

        }
    );


    function isTyping(element) {

        if (!element) {
            return false;
        }

        const tag =
            element.tagName?.toLowerCase();

        return (
            tag === "input" ||
            tag === "textarea" ||
            element.isContentEditable
        );
    }


    /* =====================================================
       TEXT SCRAMBLER
       ===================================================== */

    const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*<>[]{}";


    const scrambleElements =
        document.querySelectorAll(
            "[data-scramble]"
        );


    scrambleElements.forEach(
        (element) => {

            /*
             * Save the original text.
             */
            element.dataset.original =
                element.textContent;


            element.addEventListener(
                "mouseenter",
                () => {

                    scrambleText(element);

                }
            );


            element.addEventListener(
                "mouseleave",
                () => {

                    restoreText(element);

                }
            );

        }
    );


    function scrambleText(element) {

        if (
            element.dataset.scrambling ===
            "true"
        ) {
            return;
        }

        /*
         * Stop any previous animation.
         */
        if (element._scrambleInterval) {

            clearInterval(
                element._scrambleInterval
            );

        }


        element.dataset.scrambling =
            "true";

        element.classList.add(
            "scrambling"
        );


        const originalText =
            element.dataset.original ||
            element.textContent;


        let iteration = 0;

        const totalCharacters =
            originalText.length;


        const interval =
            setInterval(() => {

                element.textContent =
                    originalText
                        .split("")
                        .map(
                            (character, index) => {

                                /*
                                 * Keep spaces.
                                 */
                                if (
                                    character ===
                                    " "
                                ) {
                                    return " ";
                                }


                                /*
                                 * Keep line breaks.
                                 */
                                if (
                                    character ===
                                    "\n"
                                ) {
                                    return "\n";
                                }


                                /*
                                 * Characters gradually
                                 * resolve from left
                                 * to right.
                                 */
                                if (
                                    index <
                                    iteration
                                ) {

                                    return originalText[
                                        index
                                    ];

                                }


                                return characters[
                                    Math.floor(
                                        Math.random() *
                                        characters.length
                                    )
                                ];

                            }
                        )
                        .join("");


                iteration += 0.7;


                if (
                    iteration >=
                    totalCharacters
                ) {

                    clearInterval(
                        interval
                    );

                    element.textContent =
                        originalText;

                    element.dataset.scrambling =
                        "false";

                    element.classList.remove(
                        "scrambling"
                    );

                }

            }, 35);


        element._scrambleInterval =
            interval;

    }


    function restoreText(element) {

        const originalText =
            element.dataset.original;


        if (!originalText) {
            return;
        }


        if (
            element._scrambleInterval
        ) {

            clearInterval(
                element._scrambleInterval
            );

        }


        element.textContent =
            originalText;

        element.dataset.scrambling =
            "false";

        element.classList.remove(
            "scrambling"
        );

    }

});