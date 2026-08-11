```javascript
/* =========================================================
   KEEFER LAW FIRM
   JavaScript
   Bootstrap-Free Functionality
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================================
       MOBILE NAVIGATION
       ===================================================== */

    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("keeferNav");


    if (navToggle && navMenu) {

        navToggle.addEventListener("click", function () {

            const isOpen = navMenu.classList.toggle("show");

            navToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });


        /* Close mobile menu when screen becomes desktop */

        window.addEventListener("resize", function () {

            if (window.innerWidth >= 992) {

                navMenu.classList.remove("show");

                navToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

    }


    /* =====================================================
       CASE FORM
       ===================================================== */

    const caseForm = document.getElementById("caseForm");


    if (caseForm) {

        caseForm.addEventListener("submit", function (event) {

            event.preventDefault();


            const name = document.getElementById("name");
            const email = document.getElementById("email");
            const phone = document.getElementById("phone");
            const message =
                caseForm.querySelector("textarea");


            /*
             * Check whether the user entered
             * at least some information.
             */

            const fields = [
                name,
                email,
                phone,
                message
            ];


            const hasData = fields.some(function (field) {

                return (
                    field &&
                    field.value.trim() !== ""
                );

            });


            if (!hasData) {

                alert(
                    "Please enter your information before submitting."
                );

                return;

            }


            alert(
                "Thank you. Your case information has been received."
            );

        });

    }


    /* =====================================================
       PLACEHOLDER LINKS
       ===================================================== */

    const placeholderLinks =
        document.querySelectorAll(
            'a[href="javascript:void(0)"]'
        );


    placeholderLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

        });

    });

});
```
